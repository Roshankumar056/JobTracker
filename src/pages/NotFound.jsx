import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center transition-colors duration-300">
      <div className="text-center max-w-md mx-auto px-4">
        <div className="font-display font-black text-[10rem] leading-none text-slate-100 dark:text-slate-900 select-none mb-2">
          404
        </div>
        <div className="-mt-16 relative z-10">
          <div className="text-5xl mb-4">🗺️</div>
          <h1 className="font-display font-black text-3xl text-slate-900 dark:text-white mb-3">
            Page Not Found
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mb-8 leading-relaxed">
            The page you're looking for doesn't exist. It may have moved, or you might have mistyped the URL.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              to="/"
              className="px-6 py-3 bg-orange-500 text-white font-display font-bold rounded-xl hover:bg-orange-600 transition-colors"
            >
              ← Back to Home
            </Link>
            <Link
              to="/jobs"
              className="px-6 py-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-display font-bold rounded-xl hover:border-orange-400 transition-colors"
            >
              Browse Jobs
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
