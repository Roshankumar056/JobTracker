import { useParams, Link, useNavigate } from "react-router-dom";
import { jobs } from "../data/jobs";
import { useSaved } from "../context/SavedContext";

export default function JobDetails() {
  const { jobId } = useParams();
  const navigate = useNavigate();
  const { saveJob, removeJob, isJobSaved } = useSaved();

  const job = jobs.find((j) => j.id === parseInt(jobId));

  if (!job) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">🕵️</div>
          <h2 className="font-display font-black text-3xl text-slate-900 dark:text-white mb-2">Job Not Found</h2>
          <p className="text-slate-500 dark:text-slate-400 mb-6">This role may have been filled or removed.</p>
          <Link to="/jobs" className="px-6 py-3 bg-orange-500 text-white font-display font-bold rounded-xl hover:bg-orange-600 transition-colors">
            ← Back to Jobs
          </Link>
        </div>
      </div>
    );
  }

  const saved = isJobSaved(job.id);

  const handleSaveToggle = () => {
    if (saved) removeJob(job.id);
    else saveJob(job);
  };

  const typeColors = {
    "Full-time": "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-400",
    "Part-time": "bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-400",
    "Contract": "bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-400",
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
        {/* Back */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-slate-500 dark:text-slate-400 hover:text-orange-500 dark:hover:text-orange-400 font-display font-semibold text-sm mb-8 transition-colors group"
        >
          <span className="group-hover:-translate-x-1 transition-transform duration-200">←</span>
          Back to Jobs
        </button>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Header Card */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 animate-fade-in">
              <div className="flex items-start gap-5 mb-5">
                <div className={`w-16 h-16 rounded-2xl ${job.logoColor} flex items-center justify-center flex-shrink-0 shadow-lg`}>
                  <span className="text-white font-display font-black text-2xl">{job.logo}</span>
                </div>
                <div>
                  <h1 className="font-display font-black text-2xl sm:text-3xl text-slate-900 dark:text-white leading-tight mb-1">
                    {job.title}
                  </h1>
                  <p className="text-slate-500 dark:text-slate-400 font-medium">
                    {job.company} · {job.location}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                <span className={`text-sm font-semibold px-3 py-1 rounded-full ${typeColors[job.type] || typeColors["Full-time"]}`}>
                  {job.type}
                </span>
                <span className="text-sm font-semibold px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
                  {job.category}
                </span>
                {job.remote && (
                  <span className="text-sm font-semibold px-3 py-1 rounded-full bg-orange-50 dark:bg-orange-950/50 text-orange-600 dark:text-orange-400 border border-orange-200 dark:border-orange-800">
                    🌍 Remote
                  </span>
                )}
                <span className={`text-sm font-semibold px-3 py-1 rounded-full ${job.status === "Open" ? "bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-400" : "bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-400"}`}>
                  {job.status}
                </span>
              </div>
            </div>

            {/* Description */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 animate-fade-in">
              <h2 className="font-display font-bold text-lg text-slate-900 dark:text-white mb-4">About the Role</h2>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">{job.description}</p>
            </div>

            {/* Skills */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 animate-fade-in">
              <h2 className="font-display font-bold text-lg text-slate-900 dark:text-white mb-4">Required Skills</h2>
              <div className="flex flex-wrap gap-2">
                {job.skills.map((skill) => (
                  <span key={skill} className="px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-mono text-sm">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-5">
            {/* Salary Card */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 animate-slide-in">
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-1">Salary Range</p>
              <p className="font-display font-black text-2xl text-slate-900 dark:text-white">{job.salary}</p>
              <p className="text-slate-400 text-xs mt-1">Per year · before tax</p>
            </div>

            {/* Details Card */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 space-y-4 animate-slide-in">
              <h3 className="font-display font-bold text-slate-900 dark:text-white text-sm">Job Details</h3>
              {[
                { label: "Experience", value: job.experience },
                { label: "Posted", value: new Date(job.postedDate).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }) },
                { label: "Deadline", value: new Date(job.deadline).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }) },
                { label: "Category", value: job.category },
              ].map((item) => (
                <div key={item.label} className="flex justify-between items-center text-sm">
                  <span className="text-slate-500 dark:text-slate-400">{item.label}</span>
                  <span className="font-semibold text-slate-800 dark:text-slate-200">{item.value}</span>
                </div>
              ))}
            </div>

            {/* Actions */}
            <div className="space-y-3 animate-slide-in">
              <button
                onClick={handleSaveToggle}
                className={`w-full py-3 rounded-xl font-display font-bold text-sm transition-all duration-200 ${
                  saved
                    ? "bg-orange-500 text-white hover:bg-orange-600"
                    : "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-orange-400 dark:hover:border-orange-600 hover:text-orange-500"
                }`}
              >
                {saved ? "♥ Saved to Favourites" : "♡ Save this Job"}
              </button>
              <button className="w-full py-3 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-display font-bold text-sm hover:bg-orange-500 dark:hover:bg-orange-500 dark:hover:text-white transition-colors duration-200">
                Apply Now →
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
