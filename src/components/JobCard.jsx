import { memo } from "react";
import { Link } from "react-router-dom";

const JobCard = memo(function JobCard({ job, isSaved, onSave, onRemove }) {
  const handleSaveToggle = (e) => {
    e.preventDefault();
    if (isSaved) {
      onRemove(job.id);
    } else {
      onSave(job);
    }
  };

  const typeColors = {
    "Full-time": "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-400",
    "Part-time": "bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-400",
    "Contract": "bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-400",
  };

  const statusColors = {
    "Open": "bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-400",
    "Closing Soon": "bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-400",
  };

  return (
    <div className="group relative bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 hover:border-orange-300 dark:hover:border-orange-700 hover:shadow-lg hover:shadow-orange-500/5 transition-all duration-300 animate-fade-in">
      {/* Remote badge */}
      {job.remote && (
        <div className="absolute top-4 right-4">
          <span className="text-xs font-mono font-bold text-orange-500 bg-orange-50 dark:bg-orange-950/50 px-2 py-0.5 rounded-full border border-orange-200 dark:border-orange-800">
            🌍 Remote
          </span>
        </div>
      )}

      {/* Header */}
      <div className="flex items-start gap-4 mb-4">
        <div className={`w-12 h-12 rounded-xl ${job.logoColor} flex items-center justify-center flex-shrink-0 shadow-md`}>
          <span className="text-white font-display font-black text-lg">{job.logo}</span>
        </div>
        <div className="min-w-0">
          <h3 className="font-display font-bold text-slate-900 dark:text-white text-lg leading-tight group-hover:text-orange-600 dark:group-hover:text-orange-400 transition-colors duration-200 pr-16">
            {job.title}
          </h3>
          <p className="text-slate-500 dark:text-slate-400 text-sm font-medium mt-0.5">
            {job.company} · {job.location}
          </p>
        </div>
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-2 mb-4">
        <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${typeColors[job.type] || typeColors["Full-time"]}`}>
          {job.type}
        </span>
        <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
          {job.category}
        </span>
        <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${statusColors[job.status] || statusColors["Open"]}`}>
          {job.status}
        </span>
      </div>

      {/* Skills */}
      <div className="flex flex-wrap gap-1.5 mb-4">
        {job.skills.slice(0, 3).map((skill) => (
          <span key={skill} className="text-xs font-mono text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-800/50 px-2 py-0.5 rounded border border-slate-200 dark:border-slate-700">
            {skill}
          </span>
        ))}
        {job.skills.length > 3 && (
          <span className="text-xs font-mono text-slate-400 px-2 py-0.5">+{job.skills.length - 3}</span>
        )}
      </div>

      {/* Salary */}
      <p className="text-sm font-display font-bold text-slate-800 dark:text-slate-200 mb-5">
        {job.salary}
        <span className="font-body font-normal text-slate-400 text-xs ml-1">/ year</span>
      </p>

      {/* Actions */}
      <div className="flex gap-2">
        <Link
          to={`/jobs/${job.id}`}
          className="flex-1 text-center py-2 px-4 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-sm font-display font-bold hover:bg-orange-500 dark:hover:bg-orange-500 dark:hover:text-white transition-colors duration-200"
        >
          View Details
        </Link>
        <button
          onClick={handleSaveToggle}
          className={`px-3 py-2 rounded-xl border text-sm font-bold transition-all duration-200 ${
            isSaved
              ? "bg-orange-500 border-orange-500 text-white hover:bg-orange-600"
              : "border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:border-orange-400 dark:hover:border-orange-600 hover:text-orange-500"
          }`}
          title={isSaved ? "Remove from saved" : "Save job"}
        >
          {isSaved ? "♥" : "♡"}
        </button>
      </div>
    </div>
  );
});

export default JobCard;
