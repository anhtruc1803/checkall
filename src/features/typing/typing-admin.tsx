'use client';

import { useRef, useState, type FormEvent } from 'react';
import { CalendarPlus, EyeOff, LockKeyhole, LogOut, Trash2 } from 'lucide-react';
import { useFormatter, useTranslations } from 'next-intl';
import { Button } from '@/components/ui/button';
import { typingChallengeIds, type TypingChallengeId } from '@/lib/typing/competition';
import type { LeaderboardError, TypingWeek } from '@/lib/typing/leaderboard';
import { postTypingModeration, useTypingAdminLeaderboard } from './leaderboard-client';
import { TypingPublicRanking } from './typing-public-ranking';
import styles from './competition.module.css';

export function TypingAdminLogin() {
  const t = useTranslations('typing.competition.public');
  const code = useRef<HTMLInputElement>(null);
  const [working, setWorking] = useState(false);
  const [error, setError] = useState<LeaderboardError>();

  async function signIn(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const key = code.current?.value.trim();
    if (working || !key) return;
    setWorking(true);
    setError(undefined);
    const result = await postTypingModeration({ action: 'signIn' }, key);
    if (!result.error) {
      window.location.reload();
      return;
    }
    setWorking(false);
    setError(result.error);
    code.current?.focus();
  }

  return (
    <form
      method="post"
      className={`${styles.panel} ${styles.adminLogin}`}
      aria-describedby="typing-admin-help"
      onSubmit={(event) => void signIn(event)}
    >
      <p id="typing-admin-help">{t('loginHelp')}</p>
      <label className={styles.field}>
        {t('adminKey')}
        <input
          ref={code}
          type="password"
          autoComplete="current-password"
          maxLength={180}
          required
          aria-invalid={error === 'unauthorized' || undefined}
        />
      </label>
      <Button type="submit" disabled={working}>
        <LockKeyhole aria-hidden="true" />
        {t('signIn')}
      </Button>
      <p role="status" className={error || working ? 'small' : 'sr-only'}>
        {working ? t('working') : error ? t(`errors.${error}`) : ''}
      </p>
    </form>
  );
}

export function TypingAdminPanel() {
  const t = useTranslations('typing.competition');
  const format = useFormatter();
  const [challenge, setChallenge] = useState<TypingChallengeId>(typingChallengeIds[0]);
  const [week, setWeek] = useState<number | 'current'>('current');
  const [month, setMonth] = useState('');
  const leaderboard = useTypingAdminLeaderboard(challenge, week);
  const activeWeek = leaderboard.latest?.weeks[0];
  const archivedWeeks = leaderboard.latest?.weeks.slice(1) ?? [];
  const months = leaderboard.latest?.months ?? [];
  const selectedWeek = archivedWeeks.find(({ id }) => id === week);
  const selectedMonth = months.includes(month) ? month : '';
  const refreshButton = useRef<HTMLButtonElement>(null);
  const [working, setWorking] = useState(false);
  const [status, setStatus] = useState<
    LeaderboardError | 'hidden' | 'weekOpened' | { deleted: number }
  >();

  function weekLabel(period: TypingWeek) {
    const options = { dateStyle: 'medium', timeZone: 'Asia/Ho_Chi_Minh' } as const;
    const start = format.dateTime(new Date(period.openedAt), options);
    return period.closedAt
      ? `${start} – ${format.dateTime(new Date(period.closedAt), options)} · #${period.id}`
      : t('public.currentWeek');
  }

  function monthLabel(value: string) {
    return format.dateTime(new Date(`${value}-15T00:00:00Z`), {
      month: 'long',
      year: 'numeric',
      timeZone: 'Asia/Ho_Chi_Minh',
    });
  }

  async function moderate(
    body: object,
    confirmation: string,
    success: 'hidden' | 'weekOpened' | 'deleted',
  ) {
    if (working || !window.confirm(confirmation)) return;
    setWorking(true);
    setStatus(undefined);
    const result = await postTypingModeration(body);
    if (result.error === 'unauthorized') {
      window.location.reload();
      return;
    }
    setWorking(false);
    if (result.error) {
      setStatus(result.error);
      if (result.error === 'weekClosed') leaderboard.refresh();
      return;
    }
    setStatus(success === 'deleted' ? { deleted: result.data.deleted ?? 0 } : success);
    if (success === 'weekOpened') setWeek('current');
    leaderboard.changePage(1);
    leaderboard.refresh();
    if (success === 'hidden') {
      refreshButton.current?.focus();
    }
  }

  async function signOut() {
    setWorking(true);
    setStatus(undefined);
    const result = await postTypingModeration({ action: 'signOut' });
    if (!result.error) {
      window.location.reload();
      return;
    }
    setWorking(false);
    setStatus(result.error);
  }

  return (
    <>
      <div className={`${styles.buttons} ${styles.adminControls}`}>
        <div className={styles.field}>
          <label htmlFor="typing-admin-challenge">{t('challenge')}</label>
          <select
            id="typing-admin-challenge"
            value={challenge}
            disabled={working}
            onChange={(event) => {
              setChallenge(event.target.value as TypingChallengeId);
              setStatus(undefined);
            }}
          >
            {typingChallengeIds.map((id) => (
              <option key={id} value={id}>
                {t(`challenges.${id}`)}
              </option>
            ))}
          </select>
        </div>
        <label className={`${styles.field} ${styles.periodField}`}>
          {t('public.week')}
          <select
            value={week}
            disabled={working}
            onChange={(event) => {
              setWeek(event.target.value === 'current' ? 'current' : Number(event.target.value));
              setStatus(undefined);
            }}
          >
            <option value="current">{t('public.currentWeek')}</option>
            {archivedWeeks.map((period) => (
              <option key={period.id} value={period.id}>
                {weekLabel(period)}
              </option>
            ))}
          </select>
        </label>
        <Button variant="outline" disabled={working} onClick={() => void signOut()}>
          <LogOut aria-hidden="true" />
          {t('public.signOut')}
        </Button>
      </div>
      <div className={styles.panel}>
        <div className={styles.buttons}>
          <Button
            variant="outline"
            disabled={working || !activeWeek || week !== 'current' || leaderboard.pending}
            onClick={() =>
              activeWeek &&
              void moderate(
                { action: 'closeWeek', week: activeWeek.id },
                t('public.confirmClose'),
                'weekOpened',
              )
            }
          >
            <CalendarPlus aria-hidden="true" />
            {t('public.closeWeek')}
          </Button>
        </div>
        <details className={styles.retention}>
          <summary>{t('public.retention')}</summary>
          <p>{t('public.retentionHelp')}</p>
          <div className={styles.buttons}>
            <Button
              variant="outline"
              disabled={working || !selectedWeek || leaderboard.pending}
              onClick={() =>
                selectedWeek &&
                void moderate(
                  { action: 'deleteWeek', week: selectedWeek.id },
                  t('public.confirmDeleteWeek', { week: weekLabel(selectedWeek) }),
                  'deleted',
                )
              }
            >
              <Trash2 aria-hidden="true" />
              {t('public.deleteWeek')}
            </Button>
          </div>
          <div className={`${styles.buttons} ${styles.adminControls}`}>
            <label className={styles.field}>
              {t('public.month')}
              <select
                value={selectedMonth}
                disabled={working}
                onChange={(event) => setMonth(event.target.value)}
              >
                <option value="">{t('public.chooseMonth')}</option>
                {months.map((value) => (
                  <option value={value} key={value}>
                    {monthLabel(value)}
                  </option>
                ))}
              </select>
            </label>
            <Button
              variant="outline"
              disabled={working || !selectedMonth || leaderboard.pending}
              onClick={() =>
                selectedMonth &&
                void moderate(
                  { action: 'deleteMonth', month: selectedMonth },
                  t('public.confirmDeleteMonth', { month: monthLabel(selectedMonth) }),
                  'deleted',
                )
              }
            >
              <Trash2 aria-hidden="true" />
              {t('public.deleteMonth')}
            </Button>
          </div>
        </details>
      </div>
      <p role="status" className={status || working ? 'small' : 'sr-only'}>
        {working
          ? t('public.working')
          : typeof status === 'object'
            ? t('public.deleted', status)
            : status === 'hidden' || status === 'weekOpened'
              ? t(`public.${status}`)
              : status
                ? t(`public.errors.${status}`)
                : ''}
      </p>
      <TypingPublicRanking
        challenge={challenge}
        leaderboard={leaderboard}
        refreshButtonRef={refreshButton}
        renderDetails={(entry) => (
          <span className={styles.adminEmail}>{entry.email ?? t('public.noEmail')}</span>
        )}
        renderAction={(entry) => (
          <Button
            variant="outline"
            disabled={working}
            aria-label={t('public.hideNamed', { name: entry.nickname })}
            onClick={() =>
              void moderate(
                { action: 'hide', challenge, id: entry.id },
                t('public.confirmHide', { name: entry.nickname }),
                'hidden',
              )
            }
          >
            <EyeOff aria-hidden="true" />
            {t('public.hide')}
          </Button>
        )}
      />
    </>
  );
}
