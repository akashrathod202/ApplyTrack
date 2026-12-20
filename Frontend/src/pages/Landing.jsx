
import { Link } from "react-router-dom";

const Landing = () => {
  const features = [
    {
      number: "01",
      title: "Track applications",
      description:
        "Keep all your job applications organized in one simple workspace.",
    },
    {
      number: "02",
      title: "Monitor progress",
      description:
        "Know which applications are applied, in interview, offered, or rejected.",
    },
    {
      number: "03",
      title: "Stay organized",
      description:
        "Store company details, job links, dates, and notes in one place.",
    },
  ];

  return (
    <div className="min-h-screen overflow-hidden bg-slate-950 text-white">
      {/* Navbar */}
      <nav className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-8">
        <Link to="/" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500 text-lg font-bold">
            A
          </div>
          <span className="text-xl font-bold tracking-tight">
            ApplyTrack
          </span>
        </Link>

        <div className="flex items-center gap-3">
          <Link
            to="/login"
            className="rounded-lg px-4 py-2.5 text-sm font-medium text-slate-300 transition hover:text-white"
          >
            Login
          </Link>

          <Link
            to="/register"
            className="rounded-lg bg-indigo-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-950/40 transition hover:bg-indigo-400"
          >
            Get Started
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <main>
        <section className="relative mx-auto grid max-w-7xl items-center gap-14 px-6 pb-24 pt-20 lg:grid-cols-2 lg:px-8 lg:pb-32 lg:pt-28">
          <div className="pointer-events-none absolute -left-40 top-10 h-96 w-96 rounded-full bg-indigo-600/20 blur-3xl" />
          <div className="pointer-events-none absolute right-0 top-20 h-80 w-80 rounded-full bg-violet-600/10 blur-3xl" />

          <div className="relative z-10">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-indigo-400/20 bg-indigo-400/10 px-4 py-2 text-sm text-indigo-300">
              <span className="h-2 w-2 rounded-full bg-indigo-400" />
              Your personal job search workspace
            </div>

            <h1 className="max-w-2xl text-5xl font-bold leading-tight tracking-tight sm:text-6xl lg:text-7xl">
              Your next opportunity.
              <span className="mt-2 block text-indigo-400">
                Stay on track.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-lg leading-8 text-slate-400">
              Job searching can get overwhelming. ApplyTrack helps you
              organize applications, follow interview progress, and keep
              every opportunity in one place.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link
                to="/register"
                className="rounded-xl bg-indigo-500 px-7 py-4 text-sm font-semibold text-white shadow-xl shadow-indigo-950/40 transition hover:-translate-y-0.5 hover:bg-indigo-400"
              >
                Create Free Account <span className="ml-2">→</span>
              </Link>

              <Link
                to="/login"
                className="rounded-xl border border-white/15 px-7 py-4 text-sm font-semibold text-slate-200 transition hover:border-white/30 hover:bg-white/5"
              >
                I already have an account
              </Link>
            </div>

            <div className="mt-12 flex items-center gap-3 text-sm text-slate-500">
              <svg
                className="h-5 w-5 text-emerald-400"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="m5 12 4 4L19 6" />
              </svg>
              One place to manage your job search.
            </div>
          </div>

          {/* Dashboard preview */}
          <div className="relative z-10">
            <div className="absolute -inset-4 rounded-3xl bg-indigo-500/10 blur-2xl" />

            <div className="relative rounded-2xl border border-white/10 bg-slate-900 p-5 shadow-2xl shadow-black/40 sm:p-7">
              <div className="flex items-center justify-between border-b border-white/10 pb-5">
                <div>
                  <p className="text-sm text-slate-400">Your workspace</p>
                  <h2 className="mt-1 text-xl font-semibold">
                    Application Overview
                  </h2>
                </div>
                <div className="rounded-lg bg-indigo-500/15 px-3 py-2 text-xs font-medium text-indigo-300">
                  Dashboard
                </div>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {[
                  ["12", "Total"],
                  ["06", "Applied"],
                  ["03", "Interviews"],
                  ["01", "Offers"],
                ].map(([value, label]) => (
                  <div
                    key={label}
                    className="rounded-xl border border-white/10 bg-white/[0.03] p-3"
                  >
                    <p className="text-2xl font-bold">{value}</p>
                    <p className="mt-1 text-xs text-slate-400">{label}</p>
                  </div>
                ))}
              </div>

              <div className="mt-7">
                <div className="mb-4 flex items-center justify-between">
                  <h3 className="font-semibold">Recent applications</h3>
                  <span className="text-xs text-slate-500">Preview</span>
                </div>

                <div className="space-y-3">
                  {[
                    ["Google", "Backend Developer", "Interview"],
                    ["Microsoft", "Software Engineer", "Applied"],
                    ["Amazon", "Full Stack Developer", "Offered"],
                  ].map(([company, role, status]) => (
                    <div
                      key={company}
                      className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-4"
                    >
                      <div>
                        <p className="font-medium">{company}</p>
                        <p className="mt-1 text-xs text-slate-400">{role}</p>
                      </div>

                      <span
                        className={`whitespace-nowrap rounded-full px-3 py-1 text-xs font-medium ${
                          status === "Interview"
                            ? "bg-amber-400/10 text-amber-300"
                            : status === "Offered"
                              ? "bg-emerald-400/10 text-emerald-300"
                              : "bg-indigo-400/10 text-indigo-300"
                        }`}
                      >
                        {status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <p className="mt-5 text-center text-xs text-slate-500">
                Example dashboard preview — sample data
              </p>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="border-t border-white/10 bg-slate-900/60 px-6 py-20 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-widest text-indigo-400">
                Everything in one place
              </p>
              <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
                Make your job search more organized.
              </h2>
              <p className="mt-4 leading-7 text-slate-400">
                Spend less time managing spreadsheets and more time preparing
                for your next opportunity.
              </p>
            </div>

            <div className="mt-12 grid gap-5 md:grid-cols-3">
              {features.map((feature) => (
                <div
                  key={feature.number}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] p-7 transition hover:-translate-y-1 hover:border-indigo-400/40"
                >
                  <p className="text-sm font-semibold text-indigo-400">
                    {feature.number}
                  </p>
                  <h3 className="mt-5 text-xl font-semibold">
                    {feature.title}
                  </h3>
                  <p className="mt-3 leading-7 text-slate-400">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Call to action */}
        <section className="px-6 py-20 text-center lg:px-8">
          <h2 className="text-3xl font-bold sm:text-4xl">
            Ready to organize your job search?
          </h2>
          <p className="mx-auto mt-4 max-w-xl leading-7 text-slate-400">
            Create your account and start keeping track of every opportunity.
          </p>
          <Link
            to="/register"
            className="mt-8 inline-flex rounded-xl bg-indigo-500 px-7 py-4 text-sm font-semibold text-white transition hover:bg-indigo-400"
          >
            Get Started Today →
          </Link>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 px-6 py-7 text-center text-sm text-slate-500">
        © 2026 ApplyTrack. Built to make your job search organized.
      </footer>
    </div>
  );
};

export default Landing;
