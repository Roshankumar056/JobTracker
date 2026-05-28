import { NavLink } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";
import { useSaved } from "../context/SavedContext";

export default function Navbar() {
  const { isDark, toggleTheme } = useTheme();
  const { savedJobs } = useSaved();

  const linkClass = ({ isActive }) =>
    `relative font-display font-semibold text-sm tracking-wide px-1 py-0.5 transition-colors duration-200
     after:absolute after:bottom-0 after:left-0 after:h-0.5 after:bg-orange-500 after:transition-all after:duration-200
     ${isActive
      ? "text-orange-500 after:w-full"
      : "text-slate-600 dark:text-slate-300 hover:text-orange-500 dark:hover:text-orange-400 after:w-0 hover:after:w-full"
    }`;

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-md bg-white/80 dark:bg-slate-950/80 border-b border-slate-200/60 dark:border-slate-800/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <NavLink to="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center rotate-12 group-hover:rotate-0 transition-transform duration-300">
            <span className="text-white font-display font-black text-sm -rotate-12 group-hover:rotate-0 transition-transform duration-300">J</span>
          </div>
          <span className="font-display font-black text-xl text-slate-900 dark:text-white tracking-tight">
            Job<span className="text-orange-500">Deck</span>
          </span>
        </NavLink>

        {/* Links */}
        <div className="hidden sm:flex items-center gap-6">
          <NavLink to="/" end className={linkClass}>Home</NavLink>
          <NavLink to="/jobs" className={linkClass}>Explore</NavLink>
          <NavLink to="/saved" className={linkClass}>
            <span className="flex items-center gap-1.5">
              Saved
              {savedJobs.length > 0 && (
                <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-orange-500 text-white text-xs font-mono font-bold">
                  {savedJobs.length}
                </span>
              )}
            </span>
          </NavLink>
          <NavLink to="/about" className={linkClass}>About</NavLink>
        </div>

        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:border-orange-400 dark:hover:border-orange-500 transition-all duration-200 text-sm font-display font-semibold"
          aria-label="Toggle theme"
        >
          <span className="text-base">{isDark ? "☀️" : "🌙"}</span>
          <span className="hidden sm:inline text-xs">{isDark ? "Light" : "Dark"}</span>
        </button>
      </div>

      {/* Mobile nav */}
      <div className="sm:hidden flex border-t border-slate-200/60 dark:border-slate-800/60 px-4 py-2 gap-5">
        <NavLink to="/" end className={linkClass}>Home</NavLink>
        <NavLink to="/jobs" className={linkClass}>Explore</NavLink>
        <NavLink to="/saved" className={linkClass}>
          Saved {savedJobs.length > 0 && <span className="text-orange-500">({savedJobs.length})</span>}
        </NavLink>
        <NavLink to="/about" className={linkClass}>About</NavLink>
      </div>
    </nav>
  );
}
