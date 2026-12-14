import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ChevronDown, LogOut, UserRound } from "lucide-react";
import { useAuth } from "../../context/AuthContext";

export default function Navbar() {
  const { profile, signOut } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const fullName = profile?.full_name || "My account";
  const initials = fullName
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");

  async function handleSignOut() {
    setError("");

    const { error } = await signOut();

    if (error) {
      setError(error.message);
      return;
    }

    navigate("/login", { replace: true });
  }

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white">
      <div className="flex h-16 items-center justify-between px-4 sm:px-6">
        <Link
          to="/dashboard"
          className="flex items-center gap-2 text-xl font-bold tracking-tight text-[#003B73]"
        >
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#003B73] font-serif text-xl text-white">
            A
          </span>
          <span>ArtMind</span>
        </Link>

        <div className="relative">
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-haspopup="menu"
            className="flex items-center gap-2 rounded-xl p-2 transition hover:bg-slate-50"
          >
            <span className="grid h-9 w-9 place-items-center rounded-full bg-blue-100 text-sm font-semibold text-[#003B73]">
              {initials || <UserRound size={17} aria-hidden="true" />}
            </span>

            <span className="hidden text-left sm:block">
              <span className="block max-w-36 truncate text-sm font-semibold text-slate-800">
                {fullName}
              </span>
              <span className="block text-xs text-slate-500">ArtMind account</span>
            </span>

            <ChevronDown
              size={16}
              aria-hidden="true"
              className={`hidden text-slate-400 transition sm:block ${
                menuOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          {menuOpen && (
            <div
              role="menu"
              className="absolute right-0 mt-2 w-56 rounded-xl border border-slate-200 bg-white p-2 shadow-lg"
            >
              <div className="border-b border-slate-100 px-3 py-2">
                <p className="truncate text-sm font-semibold text-slate-800">
                  {fullName}
                </p>
                {profile?.email && (
                  <p className="truncate text-xs text-slate-500">
                    {profile.email}
                  </p>
                )}
              </div>

              <button
                type="button"
                role="menuitem"
                onClick={handleSignOut}
                className="mt-1 flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-slate-600 transition hover:bg-red-50 hover:text-red-700"
              >
                <LogOut size={16} aria-hidden="true" />
                Sign out
              </button>

              {error && (
                <p role="alert" className="px-3 py-2 text-xs text-red-600">
                  {error}
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}