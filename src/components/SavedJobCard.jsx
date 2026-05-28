import { memo } from "react";
import { Link } from "react-router-dom";

const SavedJobCard = memo(function SavedJobCard({ job, onRemove }) {
  return (
    <div className="flex items-center gap-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 hover:border-orange-300 dark:hover:border-orange-700 transition-all duration-200 animate-scale-in group">
      <div className={`w-11 h-11 rounded-xl ${job.logoColor} flex items-center justify-center flex-shrink-0 shadow-md`}>
        <span className="text-white font-display font-black text-base">{job.logo}</span>
      </div>

      <div className="flex-1 min-w-0">
        <Link to={`/jobs/${job.id}`} className="font-display font-bold text-slate-900 dark:text-white group-hover:text-orange-500 transition-colors duration-200 text-sm truncate block">
          {job.title}
        </Link>
        <p className="text-slate-500 dark:text-slate-400 text-xs mt-0.5">
          {job.company} · {job.type}
        </p>
      </div>

      <div className="hidden sm:block text-right">
        <p className="text-sm font-display font-bold text-slate-800 dark:text-slate-200">{job.salary}</p>
        <p className="text-xs text-slate-400">{job.category}</p>
      </div>

      <button
        onClick={() => onRemove(job.id)}
        className="ml-2 w-8 h-8 flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 text-slate-400 hover:border-red-400 hover:text-red-500 dark:hover:border-red-600 dark:hover:text-red-400 transition-all duration-200 flex-shrink-0"
        title="Remove from saved"
      >
        ✕
      </button>
    </div>
  );
});

export default SavedJobCard;
