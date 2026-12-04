export const leaderboardPath = '/api/typing/leaderboard';
export const typingLeaderboardAnchor = 'typing-public-ranking';
export const leaderboardPageSize = 25;

export type PublicTypingEntry = {
  id: string;
  rank: number;
  nickname: string;
  correct: number;
  accuracy: number;
  time: string;
};

export type AdminTypingEntry = PublicTypingEntry & { email: string | null };

export type TypingWeek = {
  id: number;
  openedAt: string;
  closedAt: string | null;
};

export type TypingBoard<Entry extends PublicTypingEntry = PublicTypingEntry> =
  | { enabled: false }
  | { enabled: true; week: TypingWeek; entries: Entry[]; more: boolean };

export type AdminTypingBoard = Extract<TypingBoard<AdminTypingEntry>, { enabled: true }> & {
  weeks: TypingWeek[];
  months: string[];
};

export type LeaderboardError =
  | 'unavailable'
  | 'invalid'
  | 'expired'
  | 'weekClosed'
  | 'tooSoon'
  | 'alreadySubmitted'
  | 'rateLimited'
  | 'unauthorized'
  | 'notFound';
