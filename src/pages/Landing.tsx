import { Link } from "react-router-dom";

/** Marketing entry point (plan section 6, screen 1). */
export function Landing() {
  return (
    <div className="mx-auto flex w-full max-w-md flex-1 flex-col items-center justify-center gap-8 px-6 py-12 text-center">
      <div>
        <h1 className="font-[family-name:var(--font-display)] text-3xl font-bold text-ink-900">
          לומדים אמהרית, שיעור קצר ביום
        </h1>
        <p className="mt-3 text-ink-700">
          כתב פידל, הגייה, ומילים שימושיות — בעברית, בקצב שלכם.
        </p>
      </div>

      <Link
        to="/onboarding"
        className="w-full rounded-full bg-terracotta-500 px-6 py-3.5 text-center text-lg font-semibold text-cream-50 shadow-sm transition-colors hover:bg-terracotta-600"
      >
        בואו נתחיל
      </Link>
    </div>
  );
}
