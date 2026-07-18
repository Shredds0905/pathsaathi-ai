/**
 * PathSaathi AI — shared data store
 * All user state lives in localStorage so it persists across page navigation.
 * Every derived value (XP, streak, lessons done, course %) is computed from
 * two primitive arrays:
 *   ps_enrolled  — number[]  : course IDs the user has enrolled in
 *   ps_progress  — string[]  : lesson IDs the user has marked as complete
 *
 * Streak is tracked separately using today's ISO date string.
 */

const KEYS = {
  enrolled: "ps_enrolled",
  progress: "ps_progress",
  lastActive: "ps_last_active",
  streak: "ps_streak",
  role: "ps_role",
  goals: "ps_goals",
} as const;

// ── Raw read / write ──────────────────────────────────────────────────────────

function readJSON<T>(key: string, fallback: T): T {
  try {
    const v = localStorage.getItem(key);
    if (!v) return fallback;
    const parsed = JSON.parse(v);
    
    // Migration: if the old data was an object like {"1-1": true}, 
    // convert it to a string array
    if (key === KEYS.progress && parsed !== null && !Array.isArray(parsed) && typeof parsed === "object") {
      const arr = Object.keys(parsed).filter(k => parsed[k] === true);
      localStorage.setItem(key, JSON.stringify(arr));
      return arr as unknown as T;
    }
    
    // Safe guard to always return array for enrolled/progress
    if ((key === KEYS.progress || key === KEYS.enrolled) && !Array.isArray(parsed)) {
      return fallback;
    }

    return parsed;
  } catch {
    return fallback;
  }
}

function writeJSON(key: string, value: unknown) {
  localStorage.setItem(key, JSON.stringify(value));
}

// ── User Identity ─────────────────────────────────────────────────────────────

export function getRole(): string {
  return localStorage.getItem(KEYS.role) || "STUDENT";
}

export function setRole(role: string) {
  localStorage.setItem(KEYS.role, role);
}

// ── Enrollment ────────────────────────────────────────────────────────────────

export function getEnrolled(): number[] {
  return readJSON<number[]>(KEYS.enrolled, []);
}

export function enroll(courseId: number) {
  const current = getEnrolled();
  if (!current.includes(courseId)) {
    writeJSON(KEYS.enrolled, [...current, courseId]);
  }
}

export function isEnrolled(courseId: number): boolean {
  return getEnrolled().includes(courseId);
}

// ── Lesson progress ───────────────────────────────────────────────────────────

export function getCompletedLessons(): string[] {
  return readJSON<string[]>(KEYS.progress, []);
}

export function isLessonDone(lessonId: string): boolean {
  return getCompletedLessons().includes(lessonId);
}

export function markLessonDone(lessonId: string) {
  const current = getCompletedLessons();
  if (!current.includes(lessonId)) {
    writeJSON(KEYS.progress, [...current, lessonId]);
    bumpStreak();
  }
}

// ── Derived stats ─────────────────────────────────────────────────────────────

/** Returns 0-100 integer for a given set of lesson IDs */
export function courseProgress(lessonIds: string[]): number {
  if (lessonIds.length === 0) return 0;
  const done = getCompletedLessons();
  const completed = lessonIds.filter((id) => done.includes(id)).length;
  return Math.round((completed / lessonIds.length) * 100);
}

export function totalLessonsDone(): number {
  return getCompletedLessons().length;
}

/** 50 XP per lesson completed */
export function totalXP(): number {
  return totalLessonsDone() * 50;
}

export function xpLevel(): number {
  return Math.floor(totalXP() / 500) + 1;
}

export function xpInCurrentLevel(): number {
  return totalXP() % 500;
}

// ── Streak ────────────────────────────────────────────────────────────────────

function todayStr(): string {
  return new Date().toISOString().slice(0, 10); // "2025-07-15"
}

export function getStreak(): number {
  return readJSON<number>(KEYS.streak, 0);
}

function bumpStreak() {
  const today = todayStr();
  const last = localStorage.getItem(KEYS.lastActive) ?? "";
  if (last === today) return; // already counted today
  const yesterday = new Date(Date.now() - 86_400_000).toISOString().slice(0, 10);
  const current = getStreak();
  const newStreak = last === yesterday ? current + 1 : 1; // reset if gap
  writeJSON(KEYS.streak, newStreak);
  localStorage.setItem(KEYS.lastActive, today);
}

// ── Weekly study minutes (demo — returns realistic distribution) ───────────────
export function weeklyMinutes(): { day: string; mins: number }[] {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const done = totalLessonsDone();
  // Provide a realistic baseline of 100 total mins if no lessons are done yet
  const baseTotal = done > 0 ? (done * 15) : 100;
  const weights = [0.08, 0.14, 0.12, 0.18, 0.16, 0.20, 0.12];
  return days.map((day, i) => ({
    day,
    mins: Math.round(baseTotal * weights[i]),
  }));
}

// ── Custom Goals ──────────────────────────────────────────────────────────────

export type Goal = { id: string; label: string; done: boolean };

export function getGoals(): Goal[] {
  return readJSON<Goal[]>(KEYS.goals, []);
}

export function saveGoals(goals: Goal[]) {
  writeJSON(KEYS.goals, goals);
}

// ── Settings ──────────────────────────────────────────────────────────────────

export type UserSettings = {
  notifications: {
    daily: boolean; streak: boolean; newCourse: boolean;
    ai: boolean; weekly: boolean; achievements: boolean;
  };
  preferences: {
    darkMode: boolean; sounds: boolean; offline: boolean; compact: boolean; animations: boolean;
  };
  language: string;
  fontSize: string;
};

const DEFAULT_SETTINGS: UserSettings = {
  notifications: { daily: true, streak: true, newCourse: false, ai: true, weekly: true, achievements: true },
  preferences: { darkMode: true, sounds: false, offline: false, compact: false, animations: true },
  language: "English",
  fontSize: "Medium",
};

export function getSettings(): UserSettings {
  return readJSON<UserSettings>("ps_settings", DEFAULT_SETTINGS);
}

export function saveSettings(settings: UserSettings) {
  writeJSON("ps_settings", settings);
}

