import { NextResponse, type NextRequest } from 'next/server';
import { z } from 'zod';
import {
  challengeId,
  entryId,
  leaderboardError,
  leaderboardJson,
  leaderboardList,
  leaderboardResponse,
  retentionMonth,
  typingLeaderboardConfig,
  typingRequestOrigin,
  weekId,
} from '@/lib/typing/server/leaderboard-http';
import {
  closeTypingWeek,
  deleteTypingMonth,
  deleteTypingWeek,
  hideTypingResult,
  listTypingAdminResults,
  openTypingLeaderboard,
} from '@/lib/typing/server/leaderboard-store';
import {
  createTypingAdminSession,
  isTypingAdminKey,
  isTypingAdminSession,
  typingAdminCookie,
  typingAdminSessionSeconds,
} from '@/lib/typing/server/typing-admin-session';

export const runtime = 'nodejs';

const adminAction = z.discriminatedUnion('action', [
  z.strictObject({ action: z.literal('signIn') }),
  z.strictObject({ action: z.literal('signOut') }),
  z.strictObject({ action: z.literal('hide'), challenge: challengeId, id: entryId }),
  z.strictObject({ action: z.literal('closeWeek'), week: weekId }),
  z.strictObject({ action: z.literal('deleteWeek'), week: weekId }),
  z.strictObject({ action: z.literal('deleteMonth'), month: retentionMonth }),
]);

export function GET(request: NextRequest) {
  const config = typingLeaderboardConfig();
  if (!config) return leaderboardError('unavailable', 503);
  if (!isTypingAdminSession(request.cookies.get(typingAdminCookie)?.value, config.key))
    return leaderboardError('unauthorized', 401);
  const params = new URL(request.url).searchParams;
  const query = leaderboardList
    .extend({ week: z.coerce.number().pipe(weekId).optional() })
    .safeParse({
      challenge: params.get('challenge'),
      page: params.get('page') ?? 1,
      week: params.get('week') ?? undefined,
    });
  if (!query.success) return leaderboardError('invalid', 400);
  try {
    using db = openTypingLeaderboard(config.file);
    const { challenge, page, week } = query.data;
    const board = listTypingAdminResults(db, challenge, page, week);
    return board
      ? leaderboardResponse({ enabled: true, ...board })
      : leaderboardError('notFound', 404);
  } catch {
    return leaderboardError('unavailable', 503);
  }
}

export async function POST(request: NextRequest) {
  const config = typingLeaderboardConfig();
  if (!config) return leaderboardError('unavailable', 503);
  const body = adminAction.safeParse(await leaderboardJson(request));
  if (!body.success) return leaderboardError('invalid', 400);

  const now = Date.now();
  const { action } = body.data;
  if (action === 'signIn' || action === 'signOut') {
    const signingIn = action === 'signIn';
    if (signingIn && !isTypingAdminKey(request, config.key))
      return leaderboardError('unauthorized', 401);
    const response = NextResponse.json({ ok: true }, { headers: { 'Cache-Control': 'no-store' } });
    response.cookies.set(
      typingAdminCookie,
      signingIn ? createTypingAdminSession(config.key, now) : '',
      {
        httpOnly: true,
        sameSite: 'strict',
        secure: typingRequestOrigin(request).startsWith('https:'),
        path: '/',
        maxAge: signingIn ? typingAdminSessionSeconds : 0,
      },
    );
    return response;
  }

  if (!isTypingAdminSession(request.cookies.get(typingAdminCookie)?.value, config.key, now))
    return leaderboardError('unauthorized', 401);
  try {
    using db = openTypingLeaderboard(config.file);
    if (action === 'closeWeek')
      return closeTypingWeek(db, body.data.week, now)
        ? leaderboardResponse({ ok: true })
        : leaderboardError('weekClosed', 409);
    if (action === 'deleteWeek' || action === 'deleteMonth') {
      const deleted =
        action === 'deleteWeek'
          ? deleteTypingWeek(db, body.data.week)
          : deleteTypingMonth(db, body.data.month);
      return deleted
        ? leaderboardResponse({ ok: true, deleted })
        : leaderboardError('notFound', 404);
    }
    const hidden = hideTypingResult(db, body.data.challenge, body.data.id);
    return hidden ? leaderboardResponse({ ok: true }) : leaderboardError('notFound', 404);
  } catch {
    return leaderboardError('unavailable', 503);
  }
}
