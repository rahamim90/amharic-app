/** Per-user domain types, mirroring the Supabase schema (plan section 9). All RLS-scoped to auth.uid(). */

export type InterfaceLang = "he" | "en";
export type LearningLevel = "beginner" | "elementary" | "intermediate";
export type LessonProgressStatus = "not_started" | "in_progress" | "completed";

export interface Profile {
  id: string;
  displayName: string;
  interfaceLang: InterfaceLang;
  targetTrack: "am_for_he" | "am_for_en";
  level: LearningLevel;
  dailyGoalMinutes: number;
  createdAt: string;
}

export interface UserProgress {
  userId: string;
  lessonId: string;
  status: LessonProgressStatus;
  score: number;
  attempts: number;
  lastPracticedAt: string;
}

export interface UserExerciseAttempt {
  id: string;
  userId: string;
  exerciseId: string;
  isCorrect: boolean;
  answerGiven: unknown;
  attemptedAt: string;
}

export interface UserWordSrs {
  userId: string;
  wordId: string;
  easeFactor: number;
  intervalDays: number;
  nextReviewAt: string;
  correctStreak: number;
}

export interface Streak {
  userId: string;
  currentStreak: number;
  longestStreak: number;
  lastActiveDate: string;
  freezeAvailable: number;
}

export interface UserHearts {
  userId: string;
  currentHearts: number;
  maxHearts: number;
  lastRefillAt: string;
}

export interface XpEvent {
  id: string;
  userId: string;
  amount: number;
  reason: string;
  createdAt: string;
}

export interface Achievement {
  id: string;
  code: string;
  title: string;
  description: string;
  icon: string;
}

export interface UserAchievement {
  userId: string;
  achievementId: string;
  earnedAt: string;
}
