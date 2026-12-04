import { mkdirSync } from 'node:fs';
import { dirname } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import type { TypingChallengeId } from '../competition';
import {
  leaderboardPageSize,
  type AdminTypingEntry,
  type PublicTypingEntry,
  type TypingWeek,
} from '../leaderboard';

type Submission = Omit<PublicTypingEntry, 'rank' | 'time'> & {
  challenge: TypingChallengeId;
  email: string;
  time: number;
  week: number;
};

type WeekRow = { id: number; openedAt: number; closedAt: number | null };
const weekFields = 'id, opened_at AS openedAt, closed_at AS closedAt';

function transaction<T>(db: DatabaseSync, mode: 'read' | 'write', work: () => T) {
  db.exec(mode === 'write' ? 'BEGIN IMMEDIATE' : 'BEGIN');
  try {
    const result = work();
    db.exec('COMMIT');
    return result;
  } finally {
    if (db.isTransaction) db.exec('ROLLBACK');
  }
}

function initialize(db: DatabaseSync) {
  if (db.prepare('PRAGMA user_version').get()?.user_version === 1) return;
  transaction(db, 'write', () => {
    if (db.prepare('PRAGMA user_version').get()?.user_version === 1) return;
    db.exec(`
      CREATE TABLE IF NOT EXISTS typing_results (
        id TEXT PRIMARY KEY,
        challenge TEXT NOT NULL,
        nickname TEXT NOT NULL,
        correct INTEGER NOT NULL,
        accuracy REAL NOT NULL,
        time INTEGER NOT NULL,
        hidden INTEGER NOT NULL DEFAULT 0
      ) STRICT;
      CREATE TABLE typing_weeks (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        opened_at INTEGER NOT NULL,
        closed_at INTEGER
      ) STRICT;
      CREATE UNIQUE INDEX typing_open_week ON typing_weeks ((1)) WHERE closed_at IS NULL;
      ALTER TABLE typing_results ADD COLUMN week_id INTEGER REFERENCES typing_weeks(id);
      ALTER TABLE typing_results ADD COLUMN email TEXT;
      INSERT INTO typing_weeks (opened_at, closed_at)
        SELECT MIN(time), MAX(time) FROM typing_results HAVING COUNT(*) > 0;
      UPDATE typing_results SET week_id = (SELECT id FROM typing_weeks);
      DROP INDEX IF EXISTS typing_results_rank;
      CREATE INDEX typing_results_rank ON typing_results
        (week_id, challenge, correct DESC, accuracy DESC, time, id) WHERE hidden = 0;
      CREATE INDEX IF NOT EXISTS typing_results_time ON typing_results (time);
      CREATE UNIQUE INDEX typing_results_email ON typing_results (week_id, challenge, email);
      CREATE TABLE typing_used_tickets (id TEXT PRIMARY KEY, time INTEGER NOT NULL) STRICT;
      CREATE INDEX typing_used_tickets_time ON typing_used_tickets (time);
    `);
    db.prepare('INSERT INTO typing_weeks (opened_at) VALUES (?)').run(Date.now());
    db.exec('PRAGMA user_version = 1');
  });
}

export function openTypingLeaderboard(file: string) {
  mkdirSync(dirname(file), { recursive: true, mode: 0o700 });
  const db = new DatabaseSync(file);
  try {
    db.exec('PRAGMA busy_timeout = 3000; PRAGMA journal_mode = WAL; PRAGMA secure_delete = ON;');
    initialize(db);
  } catch (error) {
    db.close();
    throw error;
  }
  return db;
}

export function currentTypingWeek(db: DatabaseSync) {
  return (db.prepare('SELECT id FROM typing_weeks WHERE closed_at IS NULL').get() as { id: number })
    .id;
}

function toWeek(row: WeekRow): TypingWeek {
  return {
    id: row.id,
    openedAt: new Date(row.openedAt).toISOString(),
    closedAt: row.closedAt === null ? null : new Date(row.closedAt).toISOString(),
  };
}

function listResults<Entry extends PublicTypingEntry>(
  db: DatabaseSync,
  week: number,
  challenge: TypingChallengeId,
  page: number,
  includeEmail: boolean,
) {
  const rows = db
    .prepare(
      `
    SELECT id, nickname, correct, accuracy, time ${includeEmail ? ', email' : ''},
      RANK() OVER (ORDER BY correct DESC, accuracy DESC) AS rank
    FROM typing_results WHERE week_id = ? AND challenge = ? AND hidden = 0
    ORDER BY correct DESC, accuracy DESC, time, id LIMIT ? OFFSET ?
  `,
    )
    .all(week, challenge, leaderboardPageSize + 1, (page - 1) * leaderboardPageSize) as (Omit<
    Entry,
    'time'
  > & { time: number })[];
  return {
    entries: rows.slice(0, leaderboardPageSize).map((row) => ({
      ...row,
      time: new Date(row.time).toISOString(),
    })) as Entry[],
    more: rows.length > leaderboardPageSize,
  };
}

export function listTypingResults(db: DatabaseSync, challenge: TypingChallengeId, page: number) {
  return transaction(db, 'read', () => {
    const week = db
      .prepare(`SELECT ${weekFields} FROM typing_weeks WHERE closed_at IS NULL`)
      .get() as WeekRow;
    return {
      week: toWeek(week),
      ...listResults<PublicTypingEntry>(db, week.id, challenge, page, false),
    };
  });
}

export function listTypingAdminResults(
  db: DatabaseSync,
  challenge: TypingChallengeId,
  page: number,
  selectedWeek?: number,
) {
  return transaction(db, 'read', () => {
    const weeks = (
      db
        .prepare(`SELECT ${weekFields} FROM typing_weeks ORDER BY closed_at IS NULL DESC, id DESC`)
        .all() as WeekRow[]
    ).map(toWeek);
    const week =
      selectedWeek === undefined ? weeks[0] : weeks.find(({ id }) => id === selectedWeek);
    if (!week) return null;
    const months = (
      db
        .prepare(
          `
      SELECT DISTINCT strftime('%Y-%m', r.time / 1000, 'unixepoch', '+7 hours') AS month
      FROM typing_results r JOIN typing_weeks w ON w.id = r.week_id
      WHERE w.closed_at IS NOT NULL ORDER BY month DESC
    `,
        )
        .all() as { month: string }[]
    ).map(({ month }) => month);
    return {
      week,
      weeks,
      months,
      ...listResults<AdminTypingEntry>(db, week.id, challenge, page, true),
    };
  });
}

export function submitTypingResult(db: DatabaseSync, result: Submission) {
  return transaction(db, 'write', () => {
    if (currentTypingWeek(db) !== result.week) return 'weekClosed';
    if (db.prepare('SELECT 1 FROM typing_used_tickets WHERE id = ?').get(result.id)) {
      return 'alreadySubmitted';
    }
    const recent = db
      .prepare('SELECT COUNT(*) AS total FROM typing_used_tickets WHERE time > ?')
      .get(result.time - 60_000);
    if (Number(recent?.total) >= 120) return 'rateLimited';
    db.prepare('DELETE FROM typing_used_tickets WHERE time < ?').run(result.time - 30 * 60_000);
    db.prepare('INSERT INTO typing_used_tickets VALUES (?, ?)').run(result.id, result.time);
    db.prepare(
      `
      INSERT INTO typing_results (id, week_id, challenge, nickname, email, correct, accuracy, time)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      ON CONFLICT (week_id, challenge, email) DO UPDATE SET
        id = excluded.id, nickname = excluded.nickname, correct = excluded.correct,
        accuracy = excluded.accuracy, time = excluded.time, hidden = 0
      WHERE excluded.correct > typing_results.correct
        OR (excluded.correct = typing_results.correct AND excluded.accuracy > typing_results.accuracy)
    `,
    ).run(
      result.id,
      result.week,
      result.challenge,
      result.nickname,
      result.email,
      result.correct,
      result.accuracy,
      result.time,
    );
    return 'saved';
  });
}

export function hideTypingResult(db: DatabaseSync, challenge: TypingChallengeId, id: string) {
  return (
    db
      .prepare('UPDATE typing_results SET hidden = 1 WHERE challenge = ? AND id = ?')
      .run(challenge, id).changes === 1
  );
}

export function closeTypingWeek(db: DatabaseSync, week: number, now: number) {
  return transaction(db, 'write', () => {
    const updated = db
      .prepare('UPDATE typing_weeks SET closed_at = ? WHERE id = ? AND closed_at IS NULL')
      .run(now, week);
    if (updated.changes !== 1) return false;
    db.prepare('INSERT INTO typing_weeks (opened_at) VALUES (?)').run(now);
    return true;
  });
}

export function deleteTypingWeek(db: DatabaseSync, week: number) {
  return Number(
    db
      .prepare(
        `
    DELETE FROM typing_results WHERE week_id IN
      (SELECT id FROM typing_weeks WHERE id = ? AND closed_at IS NOT NULL)
  `,
      )
      .run(week).changes,
  );
}

export function deleteTypingMonth(db: DatabaseSync, month: string) {
  const [year, index] = month.split('-').map(Number);
  const vietnamOffset = 7 * 60 * 60 * 1000;
  const start = Date.UTC(year, index - 1, 1) - vietnamOffset;
  const end = Date.UTC(year, index, 1) - vietnamOffset;
  return Number(
    db
      .prepare(
        `
    DELETE FROM typing_results WHERE time >= ? AND time < ?
      AND week_id IN (SELECT id FROM typing_weeks WHERE closed_at IS NOT NULL)
  `,
      )
      .run(start, end).changes,
  );
}
