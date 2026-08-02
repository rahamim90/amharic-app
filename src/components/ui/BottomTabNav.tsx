import { NavLink } from "react-router-dom";

const tabs = [
  { to: "/map", label: "מפה", icon: "🗺️" },
  { to: "/dictionary", label: "מילון", icon: "📖" },
  { to: "/fidel", label: "פידל", icon: "ፊደል" },
  { to: "/flashcards", label: "חזרה", icon: "🔁" },
  { to: "/profile", label: "פרופיל", icon: "👤" },
];

/** Fixed bottom tab bar for the main app shell (plan section 5, Navigation Shell). */
export function BottomTabNav() {
  return (
    <nav
      aria-label="ניווט ראשי"
      className="sticky bottom-0 z-10 flex items-stretch justify-around border-t border-ink-900/10 bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur"
    >
      {tabs.map((tab) => (
        <NavLink
          key={tab.to}
          to={tab.to}
          className={({ isActive }) =>
            `flex flex-1 flex-col items-center gap-0.5 py-2 text-xs font-medium transition-colors ${
              isActive ? "text-teal-600" : "text-ink-400"
            }`
          }
        >
          <span aria-hidden="true" className="text-lg">
            {tab.icon}
          </span>
          {tab.label}
        </NavLink>
      ))}
    </nav>
  );
}
