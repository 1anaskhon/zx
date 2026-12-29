import { useSyncExternalStore } from 'react';
import { CHAPAN_IDS, DOPPI_IDS, type ChapanStyleId, type DoppiStyleId } from '../components/mascot/styles';
import { SHOP_ITEMS, type ShopItem } from '../content/shop';
import { readJson, writeJson } from '../lib/storage';

/** XP awarded for each correct exercise on the first completion of a lesson. */
export const XP_PER_CORRECT = 10;
/** Tanga (coins) awarded for each correct exercise on the first completion of a lesson. */
export const TANGA_PER_CORRECT = 10;
/** XP awarded for each correct exercise in a practice session. */
export const XP_PER_PRACTICE_CORRECT = 5;
/** Tanga awarded for each correct exercise in a practice session. */
export const TANGA_PER_PRACTICE_CORRECT = 5;
/** Streak length that unlocks the streak badge. */
export const STREAK_BADGE_DAYS = 3;

export interface LessonRecord {
  /** Correct answers in the latest completion. */
  correct: number;
  total: number;
  /** XP granted on the first completion (0 for replays). */
  xp: number;
  completedAt: number;
}

/** What Qaldirg‘och can wear on the body. */
export type EquippedChapan = ChapanStyleId | 'none';

/**
 * Local learning progress. Stored under `swallow.progress.v1`, separate from
 * the Phase 1 settings store. Later phases sync this object with Supabase.
 */
export interface ProgressState {
  version: 1;
  xp: number;
  /** Tanga balance in the shop currency. */
  tanga: number;
  /** Consecutive days with at least one finished lesson, as of `lastActiveDay`. */
  streak: number;
  /** Longest streak ever reached. Badges use this so a broken streak keeps them. */
  bestStreak: number;
  /** Local date (YYYY-MM-DD) of the last finished lesson. */
  lastActiveDay: string | null;
  /** Streak freezes in stock. One freeze covers one missed day. */
  freezes: number;
  /** Owned shop item ids (do‘ppi and chapan). Starter items are always owned. */
  owned: string[];
  /** Do‘ppi currently worn by Qaldirg‘och. */
  equippedDoppi: DoppiStyleId;
  /** Chapan currently worn by Qaldirg‘och, or 'none'. */
  equippedChapan: EquippedChapan;
  /** Records keyed by lesson id. A lesson with a record is completed. */
  lessons: Record<string, LessonRecord>;
}

const STORAGE_KEY = 'progress.v1';
const STARTER_OWNED = SHOP_ITEMS.filter((item) => item.owned).map((item) => item.id);

function emptyState(): ProgressState {
  return {
    version: 1,
    xp: 0,
    tanga: 0,
    streak: 0,
    bestStreak: 0,
    lastActiveDay: null,
    freezes: 0,
    owned: [...STARTER_OWNED],
    equippedDoppi: 'chust',
    equippedChapan: 'none',
    lessons: {},
  };
}

const EMPTY: ProgressState = emptyState();

/** Local calendar day of a date as YYYY-MM-DD. Uses the device time zone. */
export function dayKey(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function previousDayKey(date: Date): string {
  // Noon avoids daylight-saving shifts pushing the date across midnight.
  const copy = new Date(date.getFullYear(), date.getMonth(), date.getDate(), 12);
  copy.setDate(copy.getDate() - 1);
  return dayKey(copy);
}

function parseDayKey(key: string): Date {
  const [y, m, d] = key.split('-').map(Number);
  return new Date(y, m - 1, d, 12);
}

/** Whole days from one day key to another (positive when `to` is later). */
function daysBetween(fromKey: string, toKey: string): number {
  return Math.round((parseDayKey(toKey).getTime() - parseDayKey(fromKey).getTime()) / 86_400_000);
}

/**
 * Streak as it stands today: a streak stays alive while the last finished
 * lesson was today or yesterday, and breaks after a full missed day.
 */
export function currentStreak(state: ProgressState, now: Date = new Date()): number {
  if (state.lastActiveDay === null) return 0;
  if (state.lastActiveDay === dayKey(now) || state.lastActiveDay === previousDayKey(now)) {
    return state.streak;
  }
  return 0;
}

/** Lessons finished on the local day of `now`. */
export function lessonsDoneOn(state: ProgressState, now: Date = new Date()): number {
  const today = dayKey(now);
  let done = 0;
  for (const record of Object.values(state.lessons)) {
    if (dayKey(new Date(record.completedAt)) === today) done += 1;
  }
  return done;
}

function isRecord(value: unknown): value is LessonRecord {
  if (typeof value !== 'object' || value === null) return false;
  const r = value as Record<string, unknown>;
  return (
    typeof r.correct === 'number' &&
    typeof r.total === 'number' &&
    typeof r.xp === 'number' &&
    typeof r.completedAt === 'number'
  );
}

function count(value: unknown): number {
  return typeof value === 'number' && Number.isFinite(value) && value > 0 ? Math.floor(value) : 0;
}

function findItem(itemId: string): ShopItem | undefined {
  return SHOP_ITEMS.find((item) => item.id === itemId);
}

function isDoppiStyle(value: unknown): value is DoppiStyleId {
  return typeof value === 'string' && (DOPPI_IDS as readonly string[]).includes(value);
}

function isChapanStyle(value: unknown): value is ChapanStyleId {
  return typeof value === 'string' && (CHAPAN_IDS as readonly string[]).includes(value);
}

function sanitize(raw: unknown): ProgressState {
  if (typeof raw !== 'object' || raw === null) return emptyState();
  const r = raw as Record<string, unknown>;
  const lessons: Record<string, LessonRecord> = {};
  if (typeof r.lessons === 'object' && r.lessons !== null) {
    for (const [id, record] of Object.entries(r.lessons as Record<string, unknown>)) {
      if (isRecord(record)) lessons[id] = record;
    }
  }
  const streak = count(r.streak);

  /* Owned wardrobe: starter items plus any saved purchase that still exists in the catalogue. */
  const ownedSet = new Set<string>(STARTER_OWNED);
  if (Array.isArray(r.owned)) {
    for (const id of r.owned) {
      const item = typeof id === 'string' ? findItem(id) : undefined;
      if (item && item.kind !== 'streak') ownedSet.add(item.id);
    }
  }
  const owned = [...ownedSet];
  const ownsDoppi = (style: DoppiStyleId) =>
    owned.some((id) => {
      const item = findItem(id);
      return item?.kind === 'doppi' && item.preview.doppi === style;
    });
  const ownsChapan = (style: ChapanStyleId) =>
    owned.some((id) => {
      const item = findItem(id);
      return item?.kind === 'chapan' && item.preview.chapan === style;
    });

  const equippedDoppi = isDoppiStyle(r.equippedDoppi) && ownsDoppi(r.equippedDoppi) ? r.equippedDoppi : 'chust';
  const equippedChapan =
    isChapanStyle(r.equippedChapan) && ownsChapan(r.equippedChapan) ? r.equippedChapan : 'none';

  return {
    version: 1,
    xp: count(r.xp),
    tanga: count(r.tanga),
    streak,
    bestStreak: Math.max(count(r.bestStreak), streak),
    lastActiveDay:
      typeof r.lastActiveDay === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(r.lastActiveDay)
        ? r.lastActiveDay
        : null,
    freezes: count(r.freezes),
    owned,
    equippedDoppi,
    equippedChapan,
    lessons,
  };
}

let state: ProgressState = sanitize(readJson<unknown>(STORAGE_KEY, null));
const listeners = new Set<() => void>();

function emit(): void {
  for (const listener of listeners) listener();
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function commit(next: ProgressState): void {
  state = next;
  writeJson(STORAGE_KEY, next);
  emit();
}

/** Read a slice of the progress store. Selectors must return stable values. */
export function useProgress<T>(selector: (s: ProgressState) => T): T {
  return useSyncExternalStore(
    subscribe,
    () => selector(state),
    () => selector(EMPTY),
  );
}

/** The look Qaldirg‘och wears right now: the do‘ppi and chapan bought and equipped in the shop. */
export interface MascotLook {
  doppi: DoppiStyleId;
  chapan: EquippedChapan;
}

export function useMascotLook(): MascotLook {
  const doppi = useProgress((s) => s.equippedDoppi);
  const chapan = useProgress((s) => s.equippedChapan);
  return { doppi, chapan };
}

export interface LessonReward {
  firstCompletion: boolean;
  xpEarned: number;
  tangaEarned: number;
  /** Streak after this lesson. */
  streak: number;
  /** True when this lesson is the first one finished today. */
  streakIncreased: boolean;
  /** True when a bought streak freeze covered one missed day. */
  freezeUsed: boolean;
}

/**
 * Save a finished lesson.
 * The first completion adds the lesson to the path and grants XP and tanga;
 * a replay keeps the better score but grants no extra rewards. Any finished
 * lesson (first try or replay) counts toward the daily streak. If exactly one
 * day was missed and a streak freeze is in stock, the freeze is used up and
 * the streak continues.
 */
export function recordLesson(lessonId: string, correct: number, total: number): LessonReward {
  const now = new Date();
  const today = dayKey(now);
  const previous = state.lessons[lessonId];
  const firstCompletion = previous === undefined;
  const xpEarned = firstCompletion ? correct * XP_PER_CORRECT : 0;
  const tangaEarned = firstCompletion ? correct * TANGA_PER_CORRECT : 0;
  const record: LessonRecord = firstCompletion
    ? { correct, total, xp: xpEarned, completedAt: now.getTime() }
    : { ...previous, correct: Math.max(previous.correct, correct), total };

  let streak = state.streak;
  let streakIncreased = false;
  let freezes = state.freezes;
  let freezeUsed = false;
  if (state.lastActiveDay !== today) {
    const gap = state.lastActiveDay === null ? null : daysBetween(state.lastActiveDay, today);
    if (gap === 1) {
      streak = state.streak + 1;
    } else if (gap === 2 && freezes > 0) {
      freezes -= 1;
      freezeUsed = true;
      streak = state.streak + 1;
    } else {
      streak = 1;
    }
    streakIncreased = true;
  }

  commit({
    ...state,
    xp: state.xp + xpEarned,
    tanga: state.tanga + tangaEarned,
    streak,
    bestStreak: Math.max(state.bestStreak, streak),
    lastActiveDay: today,
    freezes,
    lessons: { ...state.lessons, [lessonId]: record },
  });
  return { firstCompletion, xpEarned, tangaEarned, streak, streakIncreased, freezeUsed };
}

export interface PracticeReward {
  xpEarned: number;
  tangaEarned: number;
}

/** Save a finished practice session. Practice pays a small reward per correct answer. */
export function recordPractice(correct: number): PracticeReward {
  const xpEarned = correct * XP_PER_PRACTICE_CORRECT;
  const tangaEarned = correct * TANGA_PER_PRACTICE_CORRECT;
  commit({ ...state, xp: state.xp + xpEarned, tanga: state.tanga + tangaEarned });
  return { xpEarned, tangaEarned };
}

export type BuyResult = { ok: true } | { ok: false; reason: 'poor' | 'owned' | 'unknown' };

function equipPatch(item: ShopItem): Partial<ProgressState> {
  if (item.kind === 'doppi' && item.preview.doppi) return { equippedDoppi: item.preview.doppi };
  if (item.kind === 'chapan' && item.preview.chapan) return { equippedChapan: item.preview.chapan };
  return {};
}

/**
 * Buy a shop item with tanga.
 * A do‘ppi or chapan is added to the wardrobe and worn at once.
 * A streak freeze adds one freeze to the stock.
 */
export function buyItem(itemId: string): BuyResult {
  const item = findItem(itemId);
  if (!item) return { ok: false, reason: 'unknown' };
  if (item.kind !== 'streak' && state.owned.includes(item.id)) return { ok: false, reason: 'owned' };
  if (state.tanga < item.price) return { ok: false, reason: 'poor' };

  if (item.kind === 'streak') {
    commit({ ...state, tanga: state.tanga - item.price, freezes: state.freezes + 1 });
  } else {
    commit({
      ...state,
      tanga: state.tanga - item.price,
      owned: [...state.owned, item.id],
      ...equipPatch(item),
    });
  }
  return { ok: true };
}

/** Put an owned do‘ppi or chapan on Qaldirg‘och. Returns false when the item is not owned. */
export function equipItem(itemId: string): boolean {
  const item = findItem(itemId);
  if (!item || !state.owned.includes(item.id)) return false;
  const patch = equipPatch(item);
  if (Object.keys(patch).length === 0) return false;
  commit({ ...state, ...patch });
  return true;
}

/** Take the chapan off. */
export function unequipChapan(): void {
  if (state.equippedChapan === 'none') return;
  commit({ ...state, equippedChapan: 'none' });
}

/** Clear all progress: lessons, XP, tanga, streak, wardrobe purchases and freezes. */
export function resetProgress(): void {
  commit(emptyState());
}
