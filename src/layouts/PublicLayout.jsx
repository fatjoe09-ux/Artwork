import { useState } from "react";
import { Link, NavLink, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const navLinkClass = ({ isActive }) =>
  `rounded-lg px-3 py-2 text-sm font-medium transition ${
    isActive
      ? "bg-blue-50 text-[#003B73]"
      : "text-slate-600 hover:bg-slate-50 hover:text-[#003B73]"
  }`;

export default function PublicLayout() {
  const { user, profile } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
          {/* Brand */}
          <Link
            to="/"
            onClick={closeMenu}
            className="flex items-center gap-2 text-xl font-bold tracking-tight text-[#003B73]"
          >
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#003B73] font-serif text-xl text-white">
              A
            </span>
            ArtMind
          </Link>

          {/* Desktop navigation */}
          <nav className="hidden items-center gap-2 md:flex" aria-label="Main navigation">
            <NavLink to="/" end className={navLinkClass}>
              Home
            </NavLink>
            <NavLink to="/gallery" className={navLinkClass}>
              Gallery
            </NavLink>
          </nav>

          {/* Desktop account actions */}
          <div className="hidden items-center gap-3 md:flex">
            {user ? (
              <Link
                to="/dashboard"
                className="rounded-lg bg-[#003B73] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#0B2F5C]"
              >
                {profile?.full_name || "My dashboard"}
              </Link>
            ) : (
              <>
                <Link
                  to="/login"
                  className="rounded-lg px-4 py-2 text-sm font-semibold text-[#003B73] hover:bg-blue-50"
                >
                  Log in
                </Link>
                <Link
                  to="/signup"
                  className="rounded-lg bg-[#003B73] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#0B2F5C]"
                >
                  Create account
                </Link>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-lg text-xl text-[#003B73] hover:bg-blue-50 md:hidden"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? "×" : "☰"}
          </button>
        </div>

        {/* Mobile navigation */}
        {menuOpen && (
          <nav
            className="border-t border-slate-200 bg-white px-5 py-4 md:hidden"
            aria-label="Mobile navigation"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-2">
              <NavLink to="/" end onClick={closeMenu} className={navLinkClass}>
                Home
              </NavLink>
              <NavLink to="/gallery" onClick={closeMenu} className={navLinkClass}>
                Gallery
              </NavLink>

              <div className="mt-2 flex flex-col gap-2 border-t border-slate-100 pt-3">
                {user ? (
                  <Link
                    to="/dashboard"
                    onClick={closeMenu}
                    className="rounded-lg bg-[#003B73] px-4 py-3 text-center text-sm font-semibold text-white"
                  >
                    {profile?.full_name || "My dashboard"}
                  </Link>
                ) : (
                  <>
                    <Link
                      to="/login"
                      onClick={closeMenu}
                      className="rounded-lg px-4 py-3 text-center text-sm font-semibold text-[#003B73] hover:bg-blue-50"
                    >
                      Log in
                    </Link>
                    <Link
                      to="/signup"
                      onClick={closeMenu}
                      className="rounded-lg bg-[#003B73] px-4 py-3 text-center text-sm font-semibold text-white"
                    >
                      Create account
                    </Link>
                  </>
                )}
              </div>
            </div>
          </nav>
        )}
      </header>

      <main>
        <Outlet />
      </main>
    </div>
  );
}