import { BrowserRouter, Route, Routes, Outlet } from "react-router-dom";
import { BottomTabNav } from "@/components/ui/BottomTabNav";
import { Landing } from "@/pages/Landing";
import { Login } from "@/pages/Login";
import { Onboarding } from "@/pages/Onboarding";
import { Dashboard } from "@/pages/Dashboard";
import { LearningMap } from "@/pages/LearningMap";
import { LessonPlayer } from "@/pages/LessonPlayer";
import { LessonSummary } from "@/pages/LessonSummary";
import { FidelArea } from "@/pages/FidelArea";
import { Dictionary } from "@/pages/Dictionary";
import { Flashcards } from "@/pages/Flashcards";
import { Profile } from "@/pages/Profile";
import { AdminContent } from "@/pages/admin/AdminContent";
import { AdminAudioReview } from "@/pages/admin/AdminAudioReview";

/** Routes that show the bottom tab bar — the main logged-in app shell. */
function MainLayout() {
  return (
    <div className="flex min-h-dvh flex-1 flex-col">
      <div className="flex flex-1 flex-col">
        <Outlet />
      </div>
      <BottomTabNav />
    </div>
  );
}

/** Routes without the tab bar: marketing, auth, onboarding, admin. */
function BareLayout() {
  return (
    <div className="flex min-h-dvh flex-1 flex-col">
      <Outlet />
    </div>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<BareLayout />}>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/onboarding" element={<Onboarding />} />
          <Route path="/lesson/:lessonId" element={<LessonPlayer />} />
          <Route path="/lesson/:lessonId/summary" element={<LessonSummary />} />
          <Route path="/admin" element={<AdminContent />} />
          <Route path="/admin/audio-review" element={<AdminAudioReview />} />
        </Route>

        <Route element={<MainLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/map" element={<LearningMap />} />
          <Route path="/fidel" element={<FidelArea />} />
          <Route path="/dictionary" element={<Dictionary />} />
          <Route path="/flashcards" element={<Flashcards />} />
          <Route path="/profile" element={<Profile />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
