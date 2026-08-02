import { useParams } from "react-router-dom";
import { PlaceholderPage } from "@/components/ui/PlaceholderPage";

/** Screen 6 — ExerciseShell + hearts + progress bar (plan Phase 6, section 10). */
export function LessonPlayer() {
  const { lessonId } = useParams();
  return (
    <PlaceholderPage
      title="נגן השיעור"
      description={`תרגילי השיעור${lessonId ? ` (${lessonId})` : ""} יוצגו כאן דרך ExerciseShell, לפי exercise_type.`}
      planSection="תוכנית עבודה — שלב 6: Lesson Player + תרגילי ליבה"
    />
  );
}
