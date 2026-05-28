import { Link } from "react-router-dom";
import { jobs } from "../data/jobs";

const stats = [
  { label: "Live Jobs", value: `${jobs.length}+` },
  { label: "Top Companies", value: "50+" },
  { label: "Categories", value: "5" },
  { label: "Remote Roles", value: `${jobs.filter((j) => j.remote).length}` },
];

const features = [
  { icon: "🔍", title: "Smart Search", desc: "Find jobs by title, company, or skill in seconds." },
  { icon: "🏷️", title: "Filter by Type", desc: "Narrow down by category, employment type, or status." },
  { icon: "♥", title: "Save Favourites", desc: "Bookmark roles and build your personal shortlist." },
  { icon: "📊", title: "Salary Insights", desc: "See compensation ranges and compare across roles." },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      {/* Hero */}
      <section className="relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-20 -right-20 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl" />
          <div className="absolute top-40 -left-20 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 pt-20 pb-24">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-orange-50 dark:bg-orange-950/50 border border-orange-200 dark:border-orange-800 text-orange-600 dark:text-orange-400 text-sm font-semibold mb-6 animate-slide-in">
              <span className="w-2 h-2 bg-orange-500 rounded-full animate-pulse" />
              {jobs.filter(j => j.status === "Open").length} roles actively hiring
            </div>

            <h1 className="font-display font-black text-5xl sm:text-6xl lg:text-7xl text-slate-900 dark:text-white leading-[1.05] tracking-tight mb-6 animate-fade-in">
              Your Next Role{" "}
              <span className="relative">
                <span className="text-orange-500">Starts Here</span>
                <span className="absolute -bottom-1 left-0 w-full h-1 bg-orange-500/30 rounded-full" />
              </span>
            </h1>

            <p className="text-xl text-slate-600 dark:text-slate-400 leading-relaxed mb-10 max-w-2xl animate-fade-in">
              JobDeck aggregates top engineering, design, and creative roles from companies people actually want to work at. No noise, no spam — just great jobs.
            </p>

            <div className="flex flex-wrap gap-4 animate-fade-in">
              <Link
                to="/jobs"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-orange-500 hover:bg-orange-600 text-white font-display font-bold text-base rounded-xl shadow-lg shadow-orange-500/25 hover:shadow-orange-500/40 transition-all duration-200 hover:-translate-y-0.5"
              >
                Browse All Jobs
                <span className="text-lg">→</span>
              </Link>
              <Link
                to="/saved"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 font-display font-bold text-base rounded-xl hover:border-orange-400 dark:hover:border-orange-600 transition-all duration-200"
              >
                My Saved Jobs
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 grid grid-cols-2 sm:grid-cols-4 gap-6">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <p className="font-display font-black text-4xl text-orange-500">{s.value}</p>
              <p className="text-slate-500 dark:text-slate-400 text-sm font-medium mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20">
        <h2 className="font-display font-black text-3xl text-slate-900 dark:text-white mb-2">
          Why JobDeck?
        </h2>
        <p className="text-slate-500 dark:text-slate-400 mb-10">Built for people who care about where they work.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f) => (
            <div key={f.title} className="p-6 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-orange-300 dark:hover:border-orange-700 transition-colors duration-200">
              <div className="text-3xl mb-4">{f.icon}</div>
              <h3 className="font-display font-bold text-slate-900 dark:text-white mb-2">{f.title}</h3>
              <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Jobs Preview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-20">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="font-display font-black text-3xl text-slate-900 dark:text-white">Hot Roles</h2>
            <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Roles with high interest right now</p>
          </div>
          <Link to="/jobs" className="text-orange-500 hover:text-orange-600 font-display font-bold text-sm">
            View all →
          </Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {jobs.slice(0, 3).map((job) => (
            <Link
              key={job.id}
              to={`/jobs/${job.id}`}
              className="flex items-center gap-3 p-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-orange-300 dark:hover:border-orange-700 transition-all duration-200 group"
            >
              <div className={`w-10 h-10 rounded-xl ${job.logoColor} flex items-center justify-center flex-shrink-0`}>
                <span className="text-white font-display font-black">{job.logo}</span>
              </div>
              <div className="min-w-0">
                <p className="font-display font-bold text-slate-900 dark:text-white text-sm group-hover:text-orange-500 transition-colors truncate">{job.title}</p>
                <p className="text-slate-400 text-xs">{job.company}</p>
              </div>
              <span className="ml-auto text-slate-300 dark:text-slate-600 group-hover:text-orange-400 transition-colors">→</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
