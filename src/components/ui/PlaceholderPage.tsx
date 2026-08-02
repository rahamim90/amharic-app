interface PlaceholderPageProps {
  title: string;
  description: string;
  planSection?: string;
}

/** Scaffold-phase stand-in for screens implemented in later phases (plan section 14). */
export function PlaceholderPage({ title, description, planSection }: PlaceholderPageProps) {
  return (
    <div className="mx-auto flex w-full max-w-md flex-1 flex-col items-center justify-center gap-3 px-6 py-16 text-center">
      <h1 className="font-[family-name:var(--font-display)] text-2xl font-semibold text-ink-900">
        {title}
      </h1>
      <p className="text-ink-700">{description}</p>
      {planSection && <p className="text-xs text-ink-400">{planSection}</p>}
    </div>
  );
}
