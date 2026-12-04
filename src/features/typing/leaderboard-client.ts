import { useEffect, useState } from 'react';
import type { TypingChallengeId } from '@/lib/typing/competition';
import {
  leaderboardPath,
  type AdminTypingBoard,
  type LeaderboardError,
  type PublicTypingEntry,
  type TypingBoard,
} from '@/lib/typing/leaderboard';

async function postLeaderboard<T>(
  path: string,
  body: object,
  { adminKey, signal }: { adminKey?: string; signal?: AbortSignal } = {},
): Promise<{ data: T; error?: never } | { data?: never; error: LeaderboardError }> {
  try {
    const timeout = AbortSignal.timeout(12_000);
    const response = await fetch(path, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(adminKey ? { Authorization: `Bearer ${adminKey}` } : {}),
      },
      body: JSON.stringify(body),
      signal: signal ? AbortSignal.any([signal, timeout]) : timeout,
    });
    const data = await response.json();
    return response.ok ? { data } : { error: data.error ?? 'unavailable' };
  } catch {
    return { error: 'unavailable' };
  }
}

export function postTypingLeaderboard<T>(body: object, { signal }: { signal?: AbortSignal } = {}) {
  return postLeaderboard<T>(leaderboardPath, body, { signal });
}

export function postTypingModeration(body: object, adminKey?: string) {
  return postLeaderboard<{ ok: true; deleted?: number }>(`${leaderboardPath}/admin`, body, {
    adminKey,
  });
}

export function useTypingLeaderboard(challenge: TypingChallengeId, active: boolean) {
  return useTypingBoard<TypingBoard>(challenge, active);
}

export function useTypingAdminLeaderboard(challenge: TypingChallengeId, week: number | 'current') {
  return useTypingBoard<AdminTypingBoard>(challenge, true, week);
}

export type TypingRanking<Entry extends PublicTypingEntry> = {
  board: TypingBoard<Entry> | null | undefined;
  pending: boolean;
  page: number;
  changePage: (page: number) => void;
  refresh: () => void;
};

function useTypingBoard<Board extends TypingBoard>(
  challenge: TypingChallengeId,
  active: boolean,
  week?: number | 'current',
) {
  const [pageState, setPageState] = useState({ challenge, week, page: 1 });
  const [version, setVersion] = useState(0);
  const [result, setResult] = useState<{
    challenge: TypingChallengeId;
    week: typeof week;
    page: number;
    version: number;
    board: Board | null;
  }>();
  const page = pageState.challenge === challenge && pageState.week === week ? pageState.page : 1;
  const current =
    result?.challenge === challenge && result.week === week && result.page === page
      ? result
      : undefined;

  useEffect(() => {
    if (!active) return;
    const controller = new AbortController();
    async function load() {
      let board: Board | null = null;
      try {
        const path = week === undefined ? leaderboardPath : `${leaderboardPath}/admin`;
        const selectedWeek = typeof week === 'number' ? `&week=${week}` : '';
        const response = await fetch(`${path}?challenge=${challenge}&page=${page}${selectedWeek}`, {
          cache: 'no-store',
          signal: AbortSignal.any([controller.signal, AbortSignal.timeout(12_000)]),
        });
        if (week !== undefined && response.status === 401 && !controller.signal.aborted) {
          window.location.reload();
          return;
        }
        if (response.ok) board = await response.json();
      } catch {
        // A failed load leaves the local competition available.
      }
      if (!controller.signal.aborted) setResult({ challenge, week, page, version, board });
    }
    void load();
    return () => controller.abort();
  }, [active, challenge, page, version, week]);

  return {
    board: current?.board,
    latest: result?.board,
    pending: current?.version !== version,
    page,
    changePage: (next: number) => setPageState({ challenge, week, page: next }),
    refresh: () => setVersion((value) => value + 1),
  };
}
