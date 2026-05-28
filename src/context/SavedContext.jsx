import { createContext, useContext, useState, useEffect } from "react";

const SavedContext = createContext();

export function SavedProvider({ children }) {
  const [savedJobs, setSavedJobs] = useState(() => {
    try {
      const saved = localStorage.getItem("jobtracker-saved");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("jobtracker-saved", JSON.stringify(savedJobs));
  }, [savedJobs]);

  const saveJob = (job) => {
    setSavedJobs((prev) => {
      if (prev.find((j) => j.id === job.id)) return prev;
      return [...prev, job];
    });
  };

  const removeJob = (id) => {
    setSavedJobs((prev) => prev.filter((j) => j.id !== id));
  };

  const isJobSaved = (id) => savedJobs.some((j) => j.id === id);

  return (
    <SavedContext.Provider value={{ savedJobs, saveJob, removeJob, isJobSaved }}>
      {children}
    </SavedContext.Provider>
  );
}

export function useSaved() {
  return useContext(SavedContext);
}
