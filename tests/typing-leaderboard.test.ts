// @vitest-environment node
import { randomUUID } from 'node:crypto';
import { mkdtempSync, rmSync, rmdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { NextRequest } from 'next/server';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { GET, POST } from '@/app/api/typing/leaderboard/route';
import { GET as readAdmin, POST as moderate } from '@/app/api/typing/leaderboard/admin/route';
import {
  currentTypingWeek,
  listTypingResults,
  openTypingLeaderboard,
} from '@/lib/typing/server/leaderboard-store';
import { typingAdminSessionSeconds } from '@/lib/typing/server/typing-admin-session';
import { leaderboardPath } from '@/lib/typing/leaderboard';

const challenge = 'morning-v1';
const origin = 'http://localhost:3000';
const key = randomUUID();
const start = Date.parse('2026-11-26T00:00:00Z');
const adminPath = `${leaderboardPath}/admin`;

function query(next = challenge, page = 1) {
  return GET(new Request(`${origin}${leaderboardPath}?challenge=${next}&page=${page}`));
}

function request(body: object, path = leaderboardPath, headers: HeadersInit = {}) {
  return new NextRequest(`${origin}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...headers },
    body: JSON.stringify(body),
  });
}

async function signIn(headers: Record<string, string> = {}) {
  const response = await moderate(
    request({ action: 'signIn' }, adminPath, {
      Authorization: `Bearer ${key}`,
      ...headers,
    }),
  );
  expect(response.status).toBe(200);
  const cookie = response.headers.get('set-cookie')!;
  expect(cookie).toContain('HttpOnly');
  expect(cookie).toContain('SameSite=strict');
  expect(response.headers.get('cache-control')).toBe('no-store');
  return { header: cookie, Cookie: cookie.split(';')[0] };
}

async function begin(next = challenge) {
  const response = await POST(request({ action: 'start', challenge: next }));
  expect(response.status).toBe(200);
  expect(response.headers.get('cache-control')).toBe('no-store');
  return (await response.json()).ticket as string;
}

function score(ticket: string) {
  return {
    action: 'submit',
    challenge,
    ticket,
    correct: 150,
    accuracy: 96.1,
    nickname: '  Ánh  ',
    email: 'player@example.test',
  };
}

function adminBoard(cookie?: string, week?: number) {
  return readAdmin(
    new NextRequest(`${origin}${adminPath}?challenge=${challenge}${week ? `&week=${week}` : ''}`, {
      headers: cookie ? { Cookie: cookie } : {},
    }),
  );
}

describe('public typing leaderboard routes and SQLite', () => {
  let directory: string;
  let file: string;
  beforeEach(() => {
    directory = mkdtempSync(join(tmpdir(), 'device-lab-leaderboard-'));
    file = join(directory, 'test.sqlite');
    vi.stubEnv('TYPING_LEADERBOARD_DB', file);
    vi.stubEnv('TYPING_LEADERBOARD_ADMIN_KEY', key);
    vi.useFakeTimers();
    vi.setSystemTime(start);
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllEnvs();
    for (const suffix of ['', '-shm', '-wal']) rmSync(`${file}${suffix}`, { force: true });
    rmdirSync(directory);
  });

  it('disables the API without runtime configuration and rejects invalid query values', async () => {
    expect(query('unknown').status).toBe(400);
    expect(query(challenge, 0).status).toBe(400);
    vi.stubEnv('TYPING_LEADERBOARD_DB', undefined);
    expect(await query().json()).toEqual({ enabled: false });
    expect((await POST(request({ action: 'start', challenge }))).status).toBe(503);
  });

  it('publishes only a summary after 60 seconds and isolates the other challenge', async () => {
    const ticket = await begin();
    expect(await query().json()).toMatchObject({ enabled: true, entries: [], more: false });
    vi.setSystemTime(start + 59_999);
    const early = await POST(request(score(ticket)));
    expect(early.status).toBe(409);
    expect(await early.json()).toEqual({ error: 'tooSoon' });
    vi.setSystemTime(start + 60_000);
    const published = await POST(request(score(ticket)));
    expect(published.status).toBe(201);
    const { id } = await published.json();
    const response = query();
    expect(response.headers.get('cache-control')).toBe('no-store');
    expect(await response.json()).toEqual({
      enabled: true,
      week: { id: 1, openedAt: '2026-11-26T00:00:00.000Z', closedAt: null },
      entries: [
        {
          id,
          rank: 1,
          nickname: 'Ánh',
          correct: 150,
          accuracy: 96.1,
          time: '2026-11-26T00:01:00.000Z',
        },
      ],
      more: false,
    });
    expect((await query('riverside-v1').json()).entries).toEqual([]);
  });

  it('rejects expired, reused and challenge-mismatched tickets', async () => {
    const ticket = await begin();
    const other = await begin('riverside-v1');
    vi.setSystemTime(start + 60_000);
    expect((await POST(request(score(other)))).status).toBe(400);
    expect((await POST(request(score(`${ticket}x`)))).status).toBe(400);
    const concurrent = await Promise.all([
      POST(request(score(ticket))),
      POST(request(score(ticket))),
    ]);
    expect(concurrent.map(({ status }) => status).sort()).toEqual([201, 409]);
    vi.setSystemTime(start + 30 * 60_000 + 1);
    const expired = await POST(request({ ...score(other), challenge: 'riverside-v1' }));
    expect(await expired.json()).toEqual({ error: 'expired' });
  });

  it('rejects malformed scores, unwanted fields, oversized bodies and cross-origin writes', async () => {
    const ticket = await begin();
    vi.setSystemTime(start + 60_000);
    for (const invalid of [
      { correct: 80_000 },
      { correct: 0 },
      { accuracy: 93.12 },
      { accuracy: 101 },
      { nickname: '   ' },
      { nickname: 'Two\nlines' },
      { nickname: 'someone@example.test' },
      { nickname: 'a'.repeat(2200) },
      { email: 'invalid' },
      { email: undefined },
      { text: 'Not part of the score summary' },
    ]) {
      expect((await POST(request({ ...score(ticket), ...invalid }))).status).toBe(400);
    }
    expect(
      (await POST(request(score(ticket), leaderboardPath, { Origin: 'https://example.org' })))
        .status,
    ).toBe(400);
    expect((await query().json()).entries).toEqual([]);
  });

  it('accepts the browser origin preserved by the reverse proxy', async () => {
    const headers = { Host: 'typing.example.org', 'X-Forwarded-Proto': 'https' };
    const payload = { action: 'start', challenge };
    expect(
      (
        await POST(
          request(payload, leaderboardPath, {
            ...headers,
            Origin: 'https://typing.example.org',
          }),
        )
      ).status,
    ).toBe(200);
    expect(
      (
        await POST(
          request(payload, leaderboardPath, {
            ...headers,
            Origin: origin,
          }),
        )
      ).status,
    ).toBe(400);
  });

  it('authorizes moderation on the server and keeps hidden scores out after reopening SQLite', async () => {
    const ticket = await begin();
    vi.setSystemTime(start + 60_000);
    const { id } = await (await POST(request(score(ticket)))).json();
    const authorization = { Authorization: `Bearer ${key}` };
    const hide = { action: 'hide', challenge, id };
    expect((await moderate(request(hide, adminPath))).status).toBe(401);
    expect(
      (
        await moderate(
          request({ action: 'signIn' }, adminPath, { Authorization: 'Bearer incorrect' }),
        )
      ).status,
    ).toBe(401);
    expect((await moderate(request(hide, adminPath, authorization))).status).toBe(401);
    const { Cookie } = await signIn();
    expect(
      (await moderate(request({ ...hide, challenge: 'riverside-v1' }, adminPath, { Cookie })))
        .status,
    ).toBe(404);
    expect(
      (await moderate(request(hide, adminPath, { Cookie, Origin: 'https://example.org' }))).status,
    ).toBe(400);
    expect((await query().json()).entries).toHaveLength(1);
    expect((await moderate(request(hide, adminPath, { Cookie }))).status).toBe(200);
    using db = openTypingLeaderboard(file);
    expect(listTypingResults(db, challenge, 1).entries).toEqual([]);
    expect(db.prepare('SELECT hidden FROM typing_results WHERE id = ?').get(id)?.hidden).toBe(1);
    expect((await POST(request(score(ticket)))).status).toBe(409);
  });

  it('sets a secure session behind HTTPS and rejects tampered and expired sessions', async () => {
    const { Cookie, header } = await signIn({
      Host: 'typing.example.org',
      'X-Forwarded-Proto': 'https',
      Origin: 'https://typing.example.org',
    });
    expect(header).toContain('Secure');
    const hide = { action: 'hide', challenge, id: randomUUID() };
    const [name, token] = Cookie.split('=');
    const [expires, signature] = token.split('.');
    const tampered = `${name}=${expires}.${signature[0] === 'A' ? 'B' : 'A'}${signature.slice(1)}`;
    expect((await moderate(request(hide, adminPath, { Cookie: tampered }))).status).toBe(401);
    expect((await moderate(request(hide, adminPath, { Cookie }))).status).toBe(404);
    const logout = await moderate(request({ action: 'signOut' }, adminPath, { Cookie }));
    expect(logout.headers.get('set-cookie')).toContain('Max-Age=0');
    vi.setSystemTime(start + typingAdminSessionSeconds * 1000);
    expect((await moderate(request(hide, adminPath, { Cookie }))).status).toBe(401);
  });

  it('keeps ties across pagination, ranks by accuracy, and recalculates after hiding', async () => {
    using db = openTypingLeaderboard(file);
    const insert = db.prepare(
      'INSERT INTO typing_results (id, challenge, nickname, correct, accuracy, time, week_id) VALUES (?, ?, ?, ?, ?, ?, ?)',
    );
    const week = currentTypingWeek(db);
    const first = randomUUID();
    insert.run(first, challenge, 'More accurate', 100, 99, start + 1, week);
    for (let index = 0; index < 25; index++) {
      insert.run(randomUUID(), challenge, `Tie ${index}`, 100, 90, start + index + 2, week);
    }
    insert.run(randomUUID(), challenge, 'Fewer correct', 99, 100, start + 28, week);
    const firstPage = await query().json();
    expect(firstPage.more).toBe(true);
    expect(firstPage.entries).toHaveLength(25);
    expect(firstPage.entries[0]).toMatchObject({ nickname: 'More accurate', rank: 1 });
    expect(
      (await query(challenge, 2).json()).entries.map(({ rank }: { rank: number }) => rank),
    ).toEqual([2, 27]);
    const { Cookie } = await signIn();
    expect(
      (await moderate(request({ action: 'hide', challenge, id: first }, adminPath, { Cookie })))
        .status,
    ).toBe(200);
    expect((await query().json()).entries[0]).toMatchObject({ nickname: 'Tie 0', rank: 1 });
    expect((await query(challenge, 2).json()).entries[0]).toMatchObject({
      nickname: 'Fewer correct',
      rank: 26,
    });
  });

  it('limits submissions during a burst and accepts an unused ticket after the window', async () => {
    const ticket = await begin();
    using db = openTypingLeaderboard(file);
    const insert = db.prepare('INSERT INTO typing_used_tickets VALUES (?, ?)');
    for (let index = 0; index < 120; index++) {
      insert.run(randomUUID(), start + 60_000);
    }
    vi.setSystemTime(start + 60_001);
    expect((await POST(request(score(ticket)))).status).toBe(429);
    vi.setSystemTime(start + 120_001);
    expect((await POST(request(score(ticket)))).status).toBe(201);
  });

  it('keeps one best score per normalized email and challenge, without disclosing email or outcome', async () => {
    const tickets = await Promise.all([begin(), begin(), begin(), begin('riverside-v1')]);
    vi.setSystemTime(start + 60_000);
    const first = await POST(request(score(tickets[0])));
    const worse = await POST(
      request({
        ...score(tickets[1]),
        email: ' PLAYER@Example.Test ',
        correct: 140,
        accuracy: 100,
      }),
    );
    expect([first.status, worse.status]).toEqual([201, 201]);
    expect(await worse.json()).toEqual({ id: expect.any(String) });
    expect((await query().json()).entries).toMatchObject([{ correct: 150, accuracy: 96.1 }]);
    const better = await POST(
      request({ ...score(tickets[2]), accuracy: 99, nickname: 'Điểm tốt hơn' }),
    );
    expect(better.status).toBe(201);
    expect((await POST(request(score(tickets[0])))).status).toBe(409);
    expect((await POST(request(score(tickets[1])))).status).toBe(409);
    expect((await POST(request({ ...score(tickets[3]), challenge: 'riverside-v1' }))).status).toBe(
      201,
    );
    expect((await query('riverside-v1').json()).entries).toHaveLength(1);
    const publicBoard = query();
    expect(await publicBoard.text()).not.toContain('player@example.test');
    expect(adminBoard().status).toBe(401);
    const { Cookie } = await signIn();
    const privateBoard = adminBoard(Cookie);
    expect(privateBoard.headers.get('cache-control')).toBe('no-store');
    expect((await privateBoard.json()).entries).toMatchObject([
      { nickname: 'Điểm tốt hơn', correct: 150, accuracy: 99, email: 'player@example.test' },
    ]);
  });

  it('archives the old week exactly once and rejects a ticket issued before closure', async () => {
    const previous = await begin();
    const stale = await begin();
    vi.setSystemTime(start + 60_000);
    expect((await POST(request(score(previous)))).status).toBe(201);
    const week = (await query().json()).week.id;
    const close = { action: 'closeWeek', week };
    expect((await moderate(request(close, adminPath))).status).toBe(401);
    const { Cookie } = await signIn();
    const concurrent = await Promise.all([
      moderate(request(close, adminPath, { Cookie })),
      moderate(request(close, adminPath, { Cookie })),
    ]);
    expect(concurrent.map(({ status }) => status).sort()).toEqual([200, 409]);
    expect(await (await POST(request(score(stale)))).json()).toEqual({ error: 'weekClosed' });
    const active = await query().json();
    expect(active.week.id).not.toBe(week);
    expect(active.entries).toEqual([]);
    const archived = await adminBoard(Cookie, week).json();
    expect(archived.week.closedAt).toBe('2026-11-26T00:01:00.000Z');
    expect(archived.entries).toMatchObject([{ email: 'player@example.test' }]);
    expect(archived.weeks).toHaveLength(2);
    const fresh = await begin();
    vi.setSystemTime(start + 120_000);
    expect((await POST(request(score(fresh)))).status).toBe(201);
    expect((await query().json()).entries).toHaveLength(1);
    expect((await adminBoard(Cookie, week).json()).entries).toHaveLength(1);
  });

  it('deletes archived rows by selected week or Vietnam submission month and protects the active week', async () => {
    using db = openTypingLeaderboard(file);
    const { Cookie } = await signIn();
    const active = currentTypingWeek(db);
    const addWeek = db.prepare('INSERT INTO typing_weeks (opened_at, closed_at) VALUES (?, ?)');
    const archive = Number(addWeek.run(start - 100, start).lastInsertRowid);
    const otherArchive = Number(addWeek.run(start - 200, start - 100).lastInsertRowid);
    const insert = db.prepare(`INSERT INTO typing_results
      (id, week_id, challenge, nickname, correct, accuracy, time, email, hidden)
      VALUES (?, ?, ?, ?, 100, 99, ?, ?, ?)`);
    const boundary = Date.parse('2026-11-30T17:00:00Z');
    insert.run(randomUUID(), archive, challenge, 'November', boundary - 1, 'nov@example.test', 0);
    insert.run(randomUUID(), archive, 'riverside-v1', 'December', boundary, 'dec@example.test', 1);
    insert.run(
      randomUUID(),
      otherArchive,
      challenge,
      'Older week',
      boundary,
      'older@example.test',
      0,
    );
    insert.run(randomUUID(), active, challenge, 'Current', boundary, 'current@example.test', 0);
    const month = { action: 'deleteMonth', month: '2026-12' };
    expect((await moderate(request(month, adminPath))).status).toBe(401);
    expect(
      (await moderate(request(month, adminPath, { Cookie, Origin: 'https://example.org' }))).status,
    ).toBe(400);
    expect(await (await moderate(request(month, adminPath, { Cookie }))).json()).toEqual({
      ok: true,
      deleted: 2,
    });
    const retained = db.prepare('SELECT email FROM typing_results ORDER BY email').all();
    expect(retained.map(({ email }) => email)).toEqual([
      'current@example.test',
      'nov@example.test',
    ]);
    const deleteWeek = { action: 'deleteWeek', week: archive };
    expect((await moderate(request(deleteWeek, adminPath))).status).toBe(401);
    expect(
      (await moderate(request({ ...deleteWeek, week: active }, adminPath, { Cookie }))).status,
    ).toBe(404);
    expect(await (await moderate(request(deleteWeek, adminPath, { Cookie }))).json()).toEqual({
      ok: true,
      deleted: 1,
    });
    expect((await query().json()).entries).toMatchObject([{ nickname: 'Current' }]);
    expect((await adminBoard(Cookie, archive).json()).entries).toEqual([]);
  });

  it('moves existing scores into a private archive and keeps their IDs and hidden state', async () => {
    const id = randomUUID();
    {
      using legacy = new DatabaseSync(file);
      legacy.exec(`CREATE TABLE typing_results (
        id TEXT PRIMARY KEY, challenge TEXT NOT NULL, nickname TEXT NOT NULL,
        correct INTEGER NOT NULL, accuracy REAL NOT NULL, time INTEGER NOT NULL,
        hidden INTEGER NOT NULL DEFAULT 0
      ) STRICT;`);
      const insert = legacy.prepare('INSERT INTO typing_results VALUES (?, ?, ?, ?, ?, ?, ?)');
      insert.run(id, challenge, 'Legacy score', 80, 99, start - 10_000, 0);
      insert.run(randomUUID(), challenge, 'Hidden legacy score', 100, 100, start - 10_000, 1);
    }
    expect((await query().json()).entries).toEqual([]);
    const { Cookie } = await signIn();
    const { weeks } = await adminBoard(Cookie).json();
    const archive = await adminBoard(Cookie, weeks[1].id).json();
    expect(archive.entries).toMatchObject([{ id, nickname: 'Legacy score', email: null }]);
    using migrated = openTypingLeaderboard(file);
    expect(migrated.prepare('PRAGMA quick_check').get()?.quick_check).toBe('ok');
    expect(
      migrated.prepare('SELECT COUNT(*) AS total FROM typing_results WHERE hidden = 1').get()
        ?.total,
    ).toBe(1);
  });
});
