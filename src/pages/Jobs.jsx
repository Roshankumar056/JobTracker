import { useState, useMemo, useRef, useCallback } from "react";
import { jobs, categories, jobTypes } from "../data/jobs";
import { useSaved } from "../context/SavedContext";
import JobCard from "../components/JobCard";

export default function Jobs() {
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [typeFilter, setTypeFilter] = useState("All");
  const [sortBy, setSortBy] = useState("newest");

  const searchRef = useRef(null);
  const { saveJob, removeJob, isJobSaved } = useSaved();

  // useCallback for functions passed to child components
  const handleSave = useCallback((job) => {
    saveJob(job);
  }, [saveJob]);

  const handleRemove = useCallback((id) => {
    removeJob(id);
  }, [removeJob]);

  // useMemo for filtered + sorted list
  const filteredJobs = useMemo(() => {
    let result = jobs.filter((job) => {
      const matchesSearch =
        job.title.toLowerCase().includes(search.toLowerCase()) ||
        job.company.toLowerCase().includes(search.toLowerCase()) ||
        job.skills.some((s) => s.toLowerCase().includes(search.toLowerCase()));
      const matchesCategory = categoryFilter === "All" || job.category === categoryFilter;
      const matchesType = typeFilter === "All" || job.type === typeFilter;
      return matchesSearch && matchesCategory && matchesType;
    });

    switch (sortBy) {
      case "salary-high":
        result = [...result].sort((a, b) => b.salaryMax - a.salaryMax);
        break;
      case "salary-low":
        result = [...result].sort((a, b) => a.salaryMin - b.salaryMin);
        break;
      case "newest":
        result = [...result].sort((a, b) => new Date(b.postedDate) - new Date(a.postedDate));
        break;
      default:
        break;
    }
    return result;
  }, [search, categoryFilter, typeFilter, sortBy]);

  const focusSearch = () => {
    searchRef.current?.focus();
  };

  const clearFilters = () => {
    setSearch("");
    setCategoryFilter("All");
    setTypeFilter("All");
    setSortBy("newest");
  };

  const hasActiveFilters = search || categoryFilter !== "All" || typeFilter !== "All";

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        {/* Header */}
        <div className="mb-8">
          <h1 className="font-display font-black text-4xl text-slate-900 dark:text-white mb-2">
            Explore Jobs
          </h1>
          <p className="text-slate-500 dark:text-slate-400">
            Discover roles at companies building the future.
          </p>
        </div>

        {/* Search + Controls */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 mb-6 space-y-4">
          {/* Search row */}
          <div className="flex gap-3">
            <div className="relative flex-1">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-sm">🔍</span>
              <input
                ref={searchRef}
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search jobs, companies, skills..."
                className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/30 focus:border-orange-400 transition-all"
              />
              {search && (
                <button
                  onClick={() => setSearch("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 text-sm"
                >✕</button>
              )}
            </div>
            <button
              onClick={focusSearch}
              className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-400 text-sm font-semibold hover:border-orange-400 hover:text-orange-500 transition-all duration-200 whitespace-nowrap"
            >
              Focus Search
            </button>
          </div>

          {/* Filter row */}
          <div className="flex flex-wrap gap-3">
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/30 focus:border-orange-400 transition-all"
            >
              {categories.map((c) => (
                <option key={c} value={c}>{c === "All" ? "All Categories" : c}</option>
              ))}
            </select>

            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/30 focus:border-orange-400 transition-all"
            >
              {jobTypes.map((t) => (
                <option key={t} value={t}>{t === "All" ? "All Types" : t}</option>
              ))}
            </select>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/30 focus:border-orange-400 transition-all"
            >
              <option value="newest">Newest First</option>
              <option value="salary-high">Salary: High → Low</option>
              <option value="salary-low">Salary: Low → High</option>
            </select>

            {hasActiveFilters && (
              <button
                onClick={clearFilters}
                className="px-3 py-2 rounded-xl bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800 text-red-500 dark:text-red-400 text-sm font-semibold hover:bg-red-100 dark:hover:bg-red-950/50 transition-colors"
              >
                Clear All
              </button>
            )}

            <div className="ml-auto flex items-center text-sm text-slate-500 dark:text-slate-400 font-mono">
              Showing <span className="font-bold text-orange-500 mx-1">{filteredJobs.length}</span> results
            </div>
          </div>
        </div>

        {/* Category quick filters */}
        <div className="flex flex-wrap gap-2 mb-6">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategoryFilter(cat)}
              className={`px-4 py-1.5 rounded-full text-sm font-display font-semibold transition-all duration-200 ${
                categoryFilter === cat
                  ? "bg-orange-500 text-white shadow-md shadow-orange-500/20"
                  : "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-orange-300 dark:hover:border-orange-700"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        {filteredJobs.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredJobs.map((job) => (
              <JobCard
                key={job.id}
                job={job}
                isSaved={isJobSaved(job.id)}
                onSave={handleSave}
                onRemove={handleRemove}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-24">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="font-display font-bold text-xl text-slate-900 dark:text-white mb-2">No jobs found</h3>
            <p className="text-slate-500 dark:text-slate-400 mb-6">Try adjusting your search or filters.</p>
            <button
              onClick={clearFilters}
              className="px-6 py-2.5 bg-orange-500 text-white font-display font-bold rounded-xl hover:bg-orange-600 transition-colors"
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
