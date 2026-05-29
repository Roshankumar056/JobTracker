import { Link } from "react-router-dom";
import myPhoto from "../picture/Roshan.jpg"; // adjust path as needed
const stats = [
  { value: "12K+", label: "Jobs Listed" },
  { value: "3.4M+", label: "Applications Tracked" },
  { value: "89K+", label: "Offers Landed" },
  { value: "140+", label: "Partner Companies" },
];

const values = [
  {
    icon: "🎯",
    title: "Clarity Over Complexity",
    desc: "Job searching is overwhelming by default. We cut through the noise so you always know what to focus on next.",
  },
  {
    icon: "🤝",
    title: "People First",
    desc: "Behind every application is a person with goals, fears, and ambitions. We never forget that.",
  },
  {
    icon: "⚡",
    title: "Move Fast, Learn Faster",
    desc: "The job market doesn't wait. Neither do we. We ship, listen, and iterate — always in that order.",
  },
  {
    icon: "🔓",
    title: "Level the Playing Field",
    desc: "The best tools shouldn't be reserved for people with the best connections. Great careers are for everyone.",
  },
  {
    icon: "📣",
    title: "Radical Transparency",
    desc: "We say what we mean, share what we know, and never hide behind corporate speak.",
  },
  {
    icon: "🌱",
    title: "Growth is the Goal",
    desc: "Not just for job seekers — for our team too. We invest in people who are hungry to keep getting better.",
  },
];

const team = [
  {
    name: "Arjun Mehta",
    role: "Founder & CEO",
    bio: "Former recruiter turned builder. Spent 8 years watching great candidates get lost in broken hiring processes. Built JobDeck to fix it.",
    avatar: "AM",
    color: "bg-violet-500",
  },
  {
    name: "Priya Sharma",
    role: "Head of Product",
    bio: "Previously led product at two Series B startups. Obsessed with reducing friction in things people do every day.",
    avatar: "PS",
    color: "bg-rose-500",
  },
  {
    name: "Leo Chen",
    role: "Head of Engineering",
    bio: "Full-stack engineer with a decade in developer tooling. Believes great software should feel invisible.",
    avatar: "LC",
    color: "bg-teal-500",
  },
  {
    name: "Nadia Osei",
    role: "Head of Community",
    bio: "Career coach turned community builder. Has personally helped 500+ people land roles they're proud of.",
    avatar: "NO",
    color: "bg-amber-500",
  },
];

const articles = [
  {
    title: "How Job Seekers Landed Offers in 2026 (And How You Can Too)",
    author: "Priya Sharma",
    tag: "Job Search",
  },
  {
    title: "6 Job Search Newsletters Worth Your Inbox Space This Year",
    author: "Nadia Osei",
    tag: "Resources",
  },
  {
    title: "Stop Applying Blindly: How to Research a Company Before You Apply",
    author: "Arjun Mehta",
    tag: "Strategy",
  },
  {
    title: "The Resume Mistakes That Are Costing You Interviews in 2026",
    author: "Priya Sharma",
    tag: "Resume",
  },
];

export default function About() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl" />
          <div className="absolute top-32 -left-16 w-64 h-64 bg-amber-400/10 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 py-20 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-orange-50 dark:bg-orange-950/50 border border-orange-200 dark:border-orange-800 text-orange-600 dark:text-orange-400 text-sm font-semibold mb-6">
            👋 About JobDeck
          </div>
          <h1 className="font-display font-black text-5xl sm:text-6xl text-slate-900 dark:text-white leading-tight mb-6">
            The people behind JobDeck,{" "}
            <span className="text-orange-500">
              helping you land the job you love
            </span>
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl mx-auto mb-8">
            Our long-term goal: to help people make confident career decisions
            from the day they start working to the day they retire — starting
            with the job search.
          </p>
          <Link
            to="/jobs"
            className="inline-flex items-center gap-2 px-7 py-3.5 bg-orange-500 hover:bg-orange-600 text-white font-display font-bold rounded-xl shadow-lg shadow-orange-500/20 transition-all duration-200"
          >
            See Open Positions →
          </Link>
        </div>
      </section>

      {/* Mission */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid sm:grid-cols-2 gap-8 items-center">
          <div>
            <p className="text-xs font-mono font-bold text-orange-500 uppercase tracking-widest mb-3">
              Our Mission
            </p>
            <h2 className="font-display font-black text-3xl text-slate-900 dark:text-white leading-tight mb-4">
              Empowering job seekers to grow and thrive
            </h2>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
              To empower job seekers as they confidently grow and thrive in
              their careers. By shedding light on a complex process, we aim to
              level the playing field — ensuring everyone can pursue meaningful
              work that aligns with their unique goals and values.
            </p>
          </div>
          <div className="bg-orange-500 rounded-3xl p-8 text-white">
            <p className="font-display font-black text-5xl mb-2">1 in 3</p>
            <p className="font-semibold text-orange-100 mb-6">
              job seekers who use JobDeck land an interview within 30 days.
            </p>
            <div className="h-px bg-orange-400 mb-6" />
            <p className="text-orange-100 text-sm leading-relaxed">
              "I always knew I wanted to work in tech — I just didn't know how
              to get there. JobDeck made the path feel real."
            </p>
            <p className="text-orange-200 text-xs mt-3 font-semibold">
              — Ritika D., Software Engineer at Razorpay
            </p>
          </div>
        </div>
      </section>

      {/* Story */}
<section className="bg-white dark:bg-slate-900 border-y border-slate-200 dark:border-slate-800">
  <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
    <div className="grid md:grid-cols-2 gap-10 items-center">
      
      {/* Image */}
      <div>
        <img
          src={myPhoto}
          alt="Roshan Kumar"
          className="w-full max-w-md mx-auto rounded-2xl shadow-lg"
        />
      </div>

      {/* Content */}
      <div>
        <p className="text-xs font-mono font-bold text-orange-500 uppercase tracking-widest mb-3">
          My Journey
        </p>

        <h2 className="font-display font-black text-3xl text-slate-900 dark:text-white mb-6">
          Built from my own job search experience
        </h2>

        <div className="space-y-4 text-slate-600 dark:text-slate-400 leading-relaxed">
          <p>
            As a B.Com graduate transitioning into tech, I've spent the last few years learning development and searching for opportunities.
          </p>

          <p>
            Managing applications across multiple job portals was often frustrating and disorganized. I needed a better way to track progress and stay focused.
          </p>

          <p>
            That's why I built this platform — a simple tool designed by a job seeker, for job seekers.
          </p>

          <p className="font-semibold text-slate-800 dark:text-slate-200">
            Every feature comes from a problem I've personally faced.
          </p>
        </div>
      </div>

    </div>
  </div>
</section>

      {/* Stats */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
          {stats.map((s) => (
            <div key={s.label}>
              <p className="font-display font-black text-4xl text-orange-500 mb-1">
                {s.value}
              </p>
              <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Remote-first */}
      <section className="bg-slate-900 dark:bg-slate-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-14 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <div className="text-3xl mb-3">🌍</div>
            <h2 className="font-display font-black text-2xl text-white mb-2">
              We're a remote-first company
            </h2>
            <p className="text-slate-400 max-w-md leading-relaxed">
              Built on trust first — every team member is empowered to excel and
              innovate from wherever they are.
            </p>
          </div>
          <Link
            to="/jobs"
            className="flex-shrink-0 px-6 py-3 bg-orange-500 hover:bg-orange-600 text-white font-display font-bold rounded-xl transition-colors duration-200 whitespace-nowrap"
          >
            Join the Team →
          </Link>
        </div>
      </section>

      {/* Values */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 py-16">
        <p className="text-xs font-mono font-bold text-orange-500 uppercase tracking-widest mb-3">
          Company Values
        </p>
        <h2 className="font-display font-black text-3xl text-slate-900 dark:text-white mb-2">
          Our shared values unite us
        </h2>
        <p className="text-slate-500 dark:text-slate-400 mb-10">
          Guiding our efforts as one cohesive team.
        </p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {values.map((v) => (
            <div
              key={v.title}
              className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 hover:border-orange-300 dark:hover:border-orange-700 transition-colors duration-200"
            >
              <div className="text-3xl mb-4">{v.icon}</div>
              <h3 className="font-display font-bold text-slate-900 dark:text-white mb-2">
                {v.title}
              </h3>
              <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
                {v.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Career Hub / Articles */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 py-16">
        <p className="text-xs font-mono font-bold text-orange-500 uppercase tracking-widest mb-3">
          Our Career Hub
        </p>
        <h2 className="font-display font-black text-3xl text-slate-900 dark:text-white mb-8">
          Resources to help you get hired
        </h2>
        <div className="space-y-3">
          {articles.map((a) => (
            <div
              key={a.title}
              className="flex items-center gap-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 hover:border-orange-300 dark:hover:border-orange-700 cursor-pointer transition-all duration-200 group"
            >
              <div className="flex-1 min-w-0">
                <p className="font-display font-bold text-slate-900 dark:text-white group-hover:text-orange-500 transition-colors leading-snug mb-1">
                  {a.title}
                </p>
                <p className="text-slate-400 text-xs">By {a.author}</p>
              </div>
              <span className="flex-shrink-0 text-xs font-semibold px-2.5 py-1 rounded-full bg-orange-50 dark:bg-orange-950/40 text-orange-500 border border-orange-100 dark:border-orange-900">
                {a.tag}
              </span>
              <span className="text-slate-300 dark:text-slate-600 group-hover:text-orange-400 transition-colors flex-shrink-0">
                →
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
