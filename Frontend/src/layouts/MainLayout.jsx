
import { useState } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";

import Sidebar from "../components/Sidebar";

function MainLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();

  // Identify the active page from the URL
  const currentPage = location.pathname.startsWith(
    "/dashboard/applications"
  )
    ? "applications"
    : location.pathname === "/dashboard/add"
    ? "add"
    : location.pathname === "/dashboard/profile"
    ? "profile"
    : "dashboard";

  // Get logged-in user information
  const user = (() => {
    try {
      return JSON.parse(localStorage.getItem("user") || "{}");
    } catch {
      return {};
    }
  })();

  // Page titles and descriptions
  const pageDetails = {
    dashboard: {
      title: "Dashboard",
      description:
        "Track your job search progress and stay organized.",
    },
    applications: {
      title: "My Applications",
      description:
        "Manage and monitor all your job applications.",
    },
    add: {
      title: "Add Application",
      description:
        "Keep track of a new career opportunity.",
    },
    profile: {
      title: "My Profile",
      description:
        "View your personal account information.",
    },
  };

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/login", { replace: true });
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">

      {/* Sidebar */}
      <Sidebar
        currentPage={currentPage}
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
      />

      <main className="min-h-screen lg:ml-64">

        {/* Header */}
        <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-slate-200 bg-white/90 px-5 backdrop-blur-md sm:px-8">

          <div className="flex items-center gap-3">

            {/* Mobile menu */}
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
              aria-label="Open navigation"
              aria-expanded={sidebarOpen}
              aria-controls="app-sidebar"
            >
              <svg
                className="h-6 w-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>

            {/* Page information */}
            <div>
              <h1 className="text-xl font-bold tracking-tight text-slate-900">
                {pageDetails[currentPage]?.title || "ApplyTrack"}
              </h1>

              <p className="hidden text-sm text-slate-500 sm:block">
                {pageDetails[currentPage]?.description || ""}
              </p>
            </div>

          </div>

          {/* User information */}
          <div className="flex items-center gap-3">

            <div className="hidden text-right sm:block">
              <p className="text-sm font-semibold text-slate-800">
                {user.name || "Job Seeker"}
              </p>

              <p className="text-xs text-slate-500">
                Personal Workspace
              </p>
            </div>

            {/* User avatar */}
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-100 font-bold text-indigo-700">
              {(user.name || "JS").slice(0, 2).toUpperCase()}
            </div>

            {/* Logout */}
            <button
              type="button"
              onClick={handleLogout}
              className="rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100"
            >
              Logout
            </button>

          </div>
        </header>

        {/* Page content */}
        <div className="mx-auto max-w-7xl p-5 sm:p-8">
          <Outlet />
        </div>

      </main>
    </div>
  );
}

export default MainLayout;
