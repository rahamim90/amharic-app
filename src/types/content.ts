/** Learning-content domain types, mirroring the Supabase schema (plan section 9). */

export type ContextTag = "formal" | "casual" | "friendly" | "family";
export type MediaKind = "audio" | "image" | "video";
export type AudioSource = "tts" | "native_speaker" | "stock";
export type AudioSpeed = "normal" | "slow";
export type MediaStatus = "draft" | "pending_review" | "approved" | "rejected";

export interface MediaAsset {
  id: string;
  kind: MediaKind;
  storageBucket: string;
  storagePath: string;
  source: AudioSource;
  speed: AudioSpeed | null;
  status: MediaStatus;
  reviewedBy: string | null;
  reviewedAt: string | null;
  ttsProvider: string | null;
  ttsVoice: string | null;
  createdAt: string;
}

export interface Course {
  id: string;
  slug: string;
  sourceLang: "he" | "en";
  targetLang: "am";
  title: string;
  description: string;
  isPublished: boolean;
}

export interface Unit {
  id: string;
  courseId: string;
  orderIndex: number;
  title: string;
  description: string;
  icon: string | null;
}

export type LessonType = "vocab" | "grammar" | "fidel" | "review";

export interface Lesson {
  id: string;
  unitId: string;
  orderIndex: number;
  title: string;
  lessonType: LessonType;
  estimatedMinutes: number;
  xpReward: number;
  isPublished: boolean;
}

/**
 * exercise_type is a free string (not a DB enum) and content is opaque jsonb.
 * New exercise types are added by registering a renderer + validator in
 * src/components/exercises/registry.ts — no schema migration required.
 */
export interface Exercise<TContent = Record<string, unknown>> {
  id: string;
  lessonId: string;
  orderIndex: number;
  exerciseType: string;
  content: TContent;
  difficulty: number;
}

export interface Word {
  id: string;
  amharicFidel: string;
  translitLatin: string;
  translitHebrew: string;
  translationHe: string;
  translationEn: string | null;
  partOfSpeech: string | null;
  contextTag: ContextTag | null;
  audioNormalId: string | null;
  audioSlowId: string | null;
  notes: string | null;
}

export interface FidelCharacter {
  id: string;
  glyph: string;
  baseFamily: string;
  vowelOrder: 1 | 2 | 3 | 4 | 5 | 6 | 7;
  soundLatin: string;
  soundHebrew: string;
  audioId: string | null;
}
