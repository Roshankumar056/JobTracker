import { Link, NavLink } from "react-router-dom";
import { useSaved } from "../context/SavedContext";
import { jobs, categories } from "../data/jobs";

const navLinks = [
  { to: "/", label: "Home", end: true },
  { to: "/jobs", label: "Explore Jobs" },
  { to: "/saved", label: "Saved Jobs" },
  { to: "/about", label: "About" },
];

const categoryLinks = categories
  .filter((c) => c !== "All")
  .map((cat) => ({ label: cat, to: `/jobs?category=${cat}` }));

const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
      </svg>
    ),
  },
  {
    label: "Twitter / X",
    href: "https://twitter.com",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
];

export default function Footer() {
  const { savedJobs } = useSaved();
  const year = new Date().getFullYear();

  const remoteCount = jobs.filter((j) => j.remote).length;
  const openCount = jobs.filter((j) => j.status === "Open").length;

  return (
    <footer className="bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 transition-colors duration-300">
      {/* Top band */}
      <div className="border-b border-slate-100 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
          {[
            { value: `${jobs.length}+`, label: "Total Listings" },
            { value: `${openCount}`, label: "Actively Hiring" },
            { value: `${remoteCount}`, label: "Remote Roles" },
            { value: `${savedJobs.length}`, label: "Your Saved Jobs" },
          ].map((stat) => (
            <div key={stat.label}>
              <p className="font-display font-black text-3xl text-orange-500">{stat.value}</p>
              <p className="text-slate-500 dark:text-slate-400 text-xs font-medium mt-1 uppercase tracking-wide">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Main Footer Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand column */}
        <div className="lg:col-span-1">
          <Link to="/" className="inline-flex items-center gap-2 mb-4 group">
            <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center rotate-12 group-hover:rotate-0 transition-transform duration-300">
              <span className="text-white font-display font-black text-sm -rotate-12 group-hover:rotate-0 transition-transform duration-300">
                J
              </span>
            </div>
            <span className="font-display font-black text-xl text-slate-900 dark:text-white tracking-tight">
              Job<span className="text-orange-500">Deck</span>
            </span>
          </Link>
          <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed mb-6">
            Curated roles from companies people actually want to work at. No noise, no spam — just great jobs.
          </p>
          {/* Social links */}
          <div className="flex gap-3">
            {socialLinks.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="w-9 h-9 flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:border-orange-400 dark:hover:border-orange-600 hover:text-orange-500 dark:hover:text-orange-400 transition-all duration-200"
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Navigation column */}
        <div>
          <h3 className="font-display font-bold text-slate-900 dark:text-white text-sm uppercase tracking-widest mb-4">
            Navigation
          </h3>
          <ul className="space-y-3">
            {navLinks.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  end={link.end}
                  className={({ isActive }) =>
                    `text-sm font-medium transition-colors duration-200 ${
                      isActive
                        ? "text-orange-500"
                        : "text-slate-500 dark:text-slate-400 hover:text-orange-500 dark:hover:text-orange-400"
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>

        {/* Categories column */}
        <div>
          <h3 className="font-display font-bold text-slate-900 dark:text-white text-sm uppercase tracking-widest mb-4">
            Categories
          </h3>
          <ul className="space-y-3">
            {categoryLinks.map((cat) => (
              <li key={cat.label}>
                <Link
                  to="/jobs"
                  className="text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-orange-500 dark:hover:text-orange-400 transition-colors duration-200"
                >
                  {cat.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Newsletter column */}
        <div>
          <h3 className="font-display font-bold text-slate-900 dark:text-white text-sm uppercase tracking-widest mb-4">
            Stay Updated
          </h3>
          <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed mb-4">
            Get new job listings delivered to your inbox weekly.
          </p>
          <div className="space-y-2">
            <input
              type="email"
              placeholder="you@example.com"
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/30 focus:border-orange-400 transition-all"
            />
            <button className="w-full py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-display font-bold text-sm shadow-md shadow-orange-500/20 transition-all duration-200">
              Subscribe →
            </button>
          </div>
          <p className="text-slate-400 text-xs mt-2">No spam, ever. Unsubscribe anytime.</p>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-slate-100 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-slate-400 dark:text-slate-500 text-xs">
            © {year} JobDeck. Built with React + Tailwind CSS.
          </p>
          <div className="flex items-center gap-1.5 text-xs text-slate-400 dark:text-slate-500">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            All systems operational
          </div>
          <div className="flex gap-4">
            {["Privacy Policy", "Terms of Use", "Cookie Policy"].map((item) => (
              <span
                key={item}
                className="text-xs text-slate-400 dark:text-slate-500 hover:text-orange-500 dark:hover:text-orange-400 cursor-pointer transition-colors duration-200"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
