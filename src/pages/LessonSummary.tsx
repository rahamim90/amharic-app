import { useParams } from "react-router-dom";
import { PlaceholderPage } from "@/components/ui/PlaceholderPage";

/** Screen 7 — result, XP, new words, mistakes to review (plan Phase 10). */
export function LessonSummary() {
  const { lessonId } = useParams();
  return (
    <PlaceholderPage
      title="סיכום השיעור"
      description={`תוצאה, XP, מילים חדשות וטעויות לתרגול${lessonId ? ` עבור שיעור ${lessonId}` : ""} יוצגו כאן.`}
      planSection="תוכנית עבודה — שלב 10: סיכום שיעור + חזרה חכמה"
    />
  );
}
