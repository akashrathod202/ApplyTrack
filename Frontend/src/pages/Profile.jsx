 
import { useState } from "react";

const Profile = () => {
  const [user] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("user") || "{}");
    } catch {
      return {};
    }
  });

  const name = user.name?.trim() || "User";
  const email = user.email || "Email not available";

  const initials = name
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const details = [
    { label: "Full Name", value: name, icon: "user" },
    { label: "Email Address", value: email, icon: "mail" },
    { label: "Account Type", value: "Job Seeker", icon: "briefcase" },
    { label: "Platform", value: "ApplyTrack", icon: "layers" },
  ];

  const iconPaths = {
    user: (
      <>
        <circle cx="12" cy="8" r="4" />
        <path d="M5 21v-2a7 7 0 0 1 14 0v2" />
      </>
    ),
    mail: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </>
    ),
    briefcase: (
      <>
        <rect x="3" y="7" width="18" height="14" rx="2" />
        <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18" />
      </>
    ),
    layers: (
      <>
        <path d="m12 2 9 5-9 5-9-5 9-5Z" />
        <path d="m3 12 9 5 9-5M3 17l9 5 9-5" />
      </>
    ),
  };

  const Icon = ({ name, className = "h-5 w-5" }) => (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {iconPaths[name]}
    </svg>
  );

  return (
    <main className="mx-auto w-full max-w-6xl space-y-6 pb-10">

      {/* Header */}
      <header>
        <p className="text-sm text-slate-500">
          Dashboard <span className="mx-2">/</span>
          <span className="font-medium text-indigo-600">Profile</span>
        </p>

        <h1 className="mt-3 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          My Profile
        </h1>

        <p className="mt-2 text-sm text-slate-500">
          View your account details and personal information.
        </p>
      </header>

      {/* Profile Card */}
      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

        <div className="h-3 bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-500" />

        <div className="flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:p-8">

          <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-indigo-100 text-2xl font-bold text-indigo-700 sm:h-24 sm:w-24">
            {initials || "U"}
          </div>

          <div className="min-w-0 flex-1">
            <h2 className="break-words text-2xl font-bold text-slate-900">
              {name}
            </h2>
            <p className="mt-2 break-all text-sm text-slate-500">
              {email}
            </p>

            <div className="mt-3 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                Signed in
              </span>

              <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
                Job Seeker
              </span>
            </div>
          </div>

          <div className="hidden h-16 w-px bg-slate-200 sm:block" />

          <div className="text-left sm:text-right">
            <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
              Workspace
            </p>
            <p className="mt-1 font-semibold text-slate-800">
              ApplyTrack
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Personal Account
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">

        {/* Personal Information */}
        <section className="min-w-0 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-2 sm:p-8">

          <div className="flex items-center gap-3 border-b border-slate-100 pb-5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
              <Icon name="user" />
            </div>

            <div className="min-w-0">
              <h3 className="font-bold text-slate-900">
                Personal Information
              </h3>
              <p className="mt-1 text-xs text-slate-500">
                Your registered account details
              </p>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {details.map((item) => (
              <div
                key={item.label}
                className="min-w-0 rounded-xl border border-slate-200 p-5 transition-colors hover:border-indigo-200 hover:bg-indigo-50/30"
              >
                <div className="flex items-center gap-2 text-slate-400">
                  <Icon name={item.icon} className="h-4 w-4" />
                  <span className="text-xs font-semibold uppercase tracking-wider">
                    {item.label}
                  </span>
                </div>

                <p className="mt-3 break-words text-sm font-semibold leading-6 text-slate-800">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Right Column */}
        <aside className="flex min-w-0 flex-col gap-6">

          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="font-bold text-slate-900">
              Account Summary
            </h3>

            <p className="mt-1 text-xs text-slate-500">
              Your account overview
            </p>

            <div className="mt-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-sm text-slate-500">Status</span>
                <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                  Active
                </span>
              </div>

              <div className="h-px bg-slate-100" />

              <div className="flex items-center justify-between gap-2">
                <span className="text-sm text-slate-500">Platform</span>
                <span className="text-sm font-semibold text-slate-800">
                  ApplyTrack
                </span>
              </div>

              <div className="h-px bg-slate-100" />

              <div className="flex items-center justify-between gap-2">
                <span className="text-sm text-slate-500">Account</span>
                <span className="text-sm font-semibold text-slate-800">
                  Personal
                </span>
              </div>
            </div>
          </section>

          <section className="rounded-2xl border border-indigo-100 bg-indigo-50/60 p-6">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-indigo-600">
              <Icon name="briefcase" />
            </div>

            <h3 className="mt-4 font-bold text-slate-900">
              Your Career Journey
            </h3>

            <p className="mt-2 text-sm leading-6 text-slate-600">
              Keep your job applications organized, monitor your progress,
              and stay prepared for your next opportunity.
            </p>
          </section>

        </aside>
      </div>
    </main>
  );
};

export default Profile;
