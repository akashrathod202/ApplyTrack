 
import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import Applications from "./pages/Applications";
import AddApplication from "./pages/AddApplication";

function App() {
  const [currentPage, setCurrentPage] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const pageDetails = {
    dashboard: {
      title: "Dashboard",
      description: "Track your job search progress and stay organized.",
    },
    applications: {
      title: "My Applications",
      description: "Manage and monitor all your job applications.",
    },
    add: {
      title: "Add Application",
      description: "Keep track of a new career opportunity.",
    },
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Sidebar
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
      />

      <main className="min-h-screen lg:ml-64">
        <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-slate-200 bg-white/90 px-5 backdrop-blur-md sm:px-8">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
              aria-label="Open navigation"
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

            <div>
              <h1 className="text-xl font-bold tracking-tight text-slate-900">
                {pageDetails[currentPage].title}
              </h1>
              <p className="hidden text-sm text-slate-500 sm:block">
                {pageDetails[currentPage].description}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden text-right sm:block">
              <p className="text-sm font-semibold text-slate-800">
                Job Seeker
              </p>
              <p className="text-xs text-slate-500">Personal Workspace</p>
            </div>

            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-100 font-bold text-indigo-700">
              JS
            </div>
          </div>
        </header>

        <div className="mx-auto max-w-7xl p-5 sm:p-8">
          {currentPage === "dashboard" && <Dashboard />}

          {currentPage === "applications" && <Applications />}

          {currentPage === "add" && (
            <AddApplication
              onSuccess={() => setCurrentPage("applications")}
            />
          )}
        </div>
      </main>
    </div>
  );
}

export default App;
