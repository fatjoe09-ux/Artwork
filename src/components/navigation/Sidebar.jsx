import { Link, NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Heart,
  MessageCircle,
  History,
  Home,
} from "lucide-react";

const links = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/favorites", label: "Favorites", icon: Heart },
  { to: "/chat", label: "Art assistant", icon: MessageCircle },
  { to: "/conversations", label: "Chat history", icon: History },
];

export default function Sidebar({ mobile = false, onClose }) {
  return (
    <aside
      className={
        mobile
          ? "absolute bottom-0 left-0 top-0 z-50 flex w-64 flex-col overflow-y-auto border-r border-slate-200 bg-white p-4 shadow-xl"
          : "sticky top-16 flex h-[calc(100vh-4rem)] w-56 shrink-0 flex-col border-r border-slate-200 bg-white p-4"
      }
    >
      <div>
        <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
          Workspace
        </p>

        <nav aria-label="User navigation" className="space-y-1">
          {links.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                  isActive
                    ? "bg-blue-50 text-[#003B73]"
                    : "text-slate-600 hover:bg-slate-50 hover:text-[#003B73]"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <Icon
                    size={18}
                    strokeWidth={isActive ? 2.2 : 1.8}
                    aria-hidden="true"
                  />
                  <span>{label}</span>
                </>
              )}
            </NavLink>
          ))}
        </nav>
      </div>

      <div className="mt-auto border-t border-slate-100 pt-4">
        <Link
          to="/"
          onClick={onClose}
          className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-50 hover:text-[#003B73]"
        >
          <Home size={18} aria-hidden="true" />
          <span>Back to homepage</span>
        </Link>
      </div>
    </aside>
  );
}