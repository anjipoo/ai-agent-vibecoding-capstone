import { NavLink } from "react-router-dom";
import { cn } from "../../lib/utils";
import { ThemeToggle } from "./ThemeToggle";

const links = [
  { to: "/", label: "Dashboard" },
  { to: "/engagements/new", label: "New Engagement" },
];

export function Sidebar() {
  return (
    <aside className="flex w-64 flex-col border-r border-border bg-surface">
      <div className="border-b border-border px-6 py-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-accent">BusinessLens</p>
        <h1 className="text-lg font-bold">AI Consulting</h1>
      </div>

      <nav className="flex-1 space-y-1 px-3 py-4">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) =>
              cn(
                "block rounded-lg px-3 py-2 text-sm font-medium transition",
                isActive
                  ? "bg-accent/15 text-accent"
                  : "text-muted hover:bg-surface-elevated hover:text-zinc-900 dark:hover:text-zinc-100",
              )
            }
          >
            {link.label}
          </NavLink>
        ))}
      </nav>

      <div className="border-t border-border p-4">
        <ThemeToggle />
      </div>
    </aside>
  );
}
