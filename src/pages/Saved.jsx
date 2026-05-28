import { useMemo, useCallback } from "react";
import { Link } from "react-router-dom";
import { useSaved } from "../context/SavedContext";
import SavedJobCard from "../components/SavedJobCard";

export default function Saved() {
  const { savedJobs, removeJob } = useSaved();

  const handleRemove = useCallback((id) => {
    removeJob(id);
  }, [removeJob]);

  // useMemo for saved summary stats
  const summary = useMemo(() => {
    if (savedJobs.length === 0) return null;

    const totalMin = savedJobs.reduce((sum, j) => sum + j.salaryMin, 0);
    const totalMax = savedJobs.reduce((sum, j) => sum + j.salaryMax, 0);
    const avgMin = Math.round(totalMin / savedJobs.length);
    const avgMax = Math.round(totalMax / savedJobs.length);

    const remoteCount = savedJobs.filter((j) => j.remote).length;
    const fullTimeCount = savedJobs.filter((j) => j.type === "Full-time").length;

    const byCategory = savedJobs.reduce((acc, j) => {
      acc[j.category] = (acc[j.category] || 0) + 1;
      return acc;
    }, {});
    const topCategory = Object.entries(byCategory).sort((a, b) => b[1] - a[1])[0];

    return {
      count: savedJobs.length,
      avgSalaryRange: `$${(avgMin / 1000).toFixed(0)}k – $${(avgMax / 1000).toFixed(0)}k`,
      remoteCount,
      fullTimeCount,
      topCategory: topCategory ? topCategory[0] : "—",
    };
  }, [savedJobs]);

  if (savedJobs.length === 0) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center transition-colors duration-300">
        <div className="text-center max-w-sm mx-auto px-4">
          <div className="w-24 h-24 mx-auto mb-6 bg-orange-50 dark:bg-orange-950/30 rounded-full flex items-center justify-center text-4xl border border-orange-100 dark:border-orange-900">
            ♡
          </div>
          <h2 className="font-display font-black text-3xl text-slate-900 dark:text-white mb-3">
            No saved jobs yet
          </h2>
          <p className="text-slate-500 dark:text-slate-400 mb-8 leading-relaxed">
            Start exploring and save roles that interest you. They'll appear here for easy access.
          </p>
          <Link
            to="/jobs"
            className="inline-flex items-center gap-2 px-6 py-3 bg-orange-500 text-white font-display font-bold rounded-xl hover:bg-orange-600 transition-colors shadow-lg shadow-orange-500/20"
          >
            Browse Jobs →
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
        {/* Header */}
        <div className="mb-8">
          <h1 className="font-display font-black text-4xl text-slate-900 dark:text-white mb-2">
            Saved Jobs
          </h1>
          <p className="text-slate-500 dark:text-slate-400">
            Your personal shortlist · {savedJobs.length} role{savedJobs.length !== 1 ? "s" : ""} saved
          </p>
        </div>

        {/* Summary Stats */}
        {summary && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
            {[
              { label: "Saved Roles", value: summary.count, icon: "♥" },
              { label: "Avg. Salary", value: summary.avgSalaryRange, icon: "💰" },
              { label: "Remote Roles", value: summary.remoteCount, icon: "🌍" },
              { label: "Top Category", value: summary.topCategory, icon: "🏷️" },
            ].map((stat) => (
              <div key={stat.label} className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 animate-scale-in">
                <div className="text-2xl mb-2">{stat.icon}</div>
                <p className="font-display font-black text-lg text-slate-900 dark:text-white leading-tight">{stat.value}</p>
                <p className="text-slate-400 text-xs mt-0.5">{stat.label}</p>
              </div>
            ))}
          </div>
        )}

        {/* Jobs List */}
        <div className="space-y-3">
          {savedJobs.map((job) => (
            <SavedJobCard key={job.id} job={job} onRemove={handleRemove} />
          ))}
        </div>

        {/* Footer action */}
        <div className="mt-8 text-center">
          <Link
            to="/jobs"
            className="inline-flex items-center gap-2 text-orange-500 hover:text-orange-600 font-display font-bold text-sm transition-colors"
          >
            ← Continue Exploring
          </Link>
        </div>
      </div>
    </div>
  );
}
