import { Link } from "react-router-dom";

const features = [
  { icon: "🔍", title: "Search & Filter", desc: "Search jobs by title, company, or skills. Filter by category (Engineering, Design, Data, Marketing, AI/ML) and employment type (Full-time, Part-time, Contract)." },
  { icon: "♥", title: "Save Jobs", desc: "Bookmark roles you're interested in. Your saved jobs persist across sessions using localStorage. View salary insights and category breakdowns in your saved jobs summary." },
  { icon: "📄", title: "Detailed Job Pages", desc: "Click any job to see the full listing — skills required, experience level, salary range, deadlines, remote status, and more." },
  { icon: "🌙", title: "Light & Dark Mode", desc: "Switch between light and dark themes. Your preference is saved automatically." },
  { icon: "⚡", title: "Optimised Performance", desc: "Built with useMemo, useCallback, and React.memo to avoid unnecessary re-renders as your job list grows." },
];

const techStack = [
  { name: "React 18", desc: "UI framework" },
  { name: "React Router v6", desc: "Client-side routing" },
  { name: "Tailwind CSS v3", desc: "Styling" },
  { name: "Context API", desc: "State management" },
  { name: "localStorage", desc: "Persistence" },
];

export default function About() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16">
        {/* Header */}
        <div className="mb-12 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-orange-50 dark:bg-orange-950/50 border border-orange-200 dark:border-orange-800 text-orange-600 dark:text-orange-400 text-sm font-semibold mb-6">
            📋 About this Project
          </div>
          <h1 className="font-display font-black text-5xl text-slate-900 dark:text-white mb-4 leading-tight">
            What is<br /><span className="text-orange-500">JobDeck?</span>
          </h1>
          <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
            JobDeck is a Job Tracker application — a mini React project built to demonstrate modern React patterns and best practices. The theme is curated job listings from top tech and creative companies.
          </p>
        </div>

        {/* Purpose */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 mb-6 animate-fade-in">
          <h2 className="font-display font-bold text-xl text-slate-900 dark:text-white mb-3">Project Purpose</h2>
          <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
            This application was built as an 8-hour mini React project to practise building a complete multi-page app from scratch. It covers routing, state management, filtering, search, favourites, theme switching, and React optimisation patterns — all without Redux.
          </p>
        </div>

        {/* Features */}
        <div className="mb-6 animate-fade-in">
          <h2 className="font-display font-bold text-xl text-slate-900 dark:text-white mb-4">Key Features</h2>
          <div className="space-y-3">
            {features.map((f) => (
              <div key={f.title} className="flex gap-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4">
                <span className="text-2xl flex-shrink-0 mt-0.5">{f.icon}</span>
                <div>
                  <p className="font-display font-bold text-slate-900 dark:text-white text-sm mb-1">{f.title}</p>
                  <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* React Concepts */}
        <div className="bg-slate-900 dark:bg-slate-800 rounded-2xl p-6 mb-6 animate-fade-in">
          <h2 className="font-display font-bold text-xl text-white mb-4">React Concepts Used</h2>
          <div className="grid grid-cols-2 gap-2">
            {["useState", "useRef", "useMemo", "useCallback", "useContext", "useParams", "React.memo", "React Router", "Context API", "Dynamic Routes"].map((concept) => (
              <div key={concept} className="flex items-center gap-2 text-sm text-slate-300">
                <span className="w-1.5 h-1.5 bg-orange-500 rounded-full flex-shrink-0" />
                <span className="font-mono">{concept}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Tech Stack */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 mb-10 animate-fade-in">
          <h2 className="font-display font-bold text-xl text-slate-900 dark:text-white mb-4">Tech Stack</h2>
          <div className="flex flex-wrap gap-3">
            {techStack.map((t) => (
              <div key={t.name} className="px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                <p className="font-mono font-bold text-sm text-slate-900 dark:text-white">{t.name}</p>
                <p className="text-slate-400 text-xs">{t.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center animate-fade-in">
          <Link
            to="/jobs"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-orange-500 hover:bg-orange-600 text-white font-display font-bold rounded-xl shadow-lg shadow-orange-500/20 transition-all duration-200"
          >
            Explore Jobs →
          </Link>
        </div>
      </div>
    </div>
  );
}
