 
// function Sidebar({
//   currentPage,
//   setCurrentPage,
//   sidebarOpen,
//   setSidebarOpen,
// }) {
//   const navigation = [
//     {
//       id: "dashboard",
//       label: "Dashboard",
//       icon: (
//         <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
//           <rect x="3" y="3" width="7" height="9" rx="1" />
//           <rect x="14" y="3" width="7" height="5" rx="1" />
//           <rect x="14" y="12" width="7" height="9" rx="1" />
//           <rect x="3" y="16" width="7" height="5" rx="1" />
//         </svg>
//       ),
//     },
//     {
//       id: "applications",
//       label: "Applications",
//       icon: (
//         <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
//           <rect x="3" y="4" width="18" height="17" rx="2" />
//           <path d="M16 2v4M8 2v4M3 10h18" />
//         </svg>
//       ),
//     },
//     {
//       id: "add",
//       label: "Add Application",
//       icon: (
//         <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
//           <circle cx="12" cy="12" r="9" />
//           <path d="M12 8v8M8 12h8" />
//         </svg>
//       ),
//     },
//     {
//       id: "profile",
//       label: "My Profile",
//       icon: (
//         <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
//           <circle cx="12" cy="8" r="4" />
//           <path d="M4 21a8 8 0 0 1 16 0" />
//         </svg>
//       ),
//     },
//   ];

//   const handleNavigation = (page) => {
//     setCurrentPage(page);
//     setSidebarOpen(false);
//   };

//   return (
//     <>
//       {sidebarOpen && (
//         <div
//           className="fixed inset-0 z-40 bg-slate-950/50 lg:hidden"
//           onClick={() => setSidebarOpen(false)}
//         />
//       )}

//       <aside
//         className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col bg-slate-950 text-white transition-transform duration-300 ${
//           sidebarOpen ? "translate-x-0" : "-translate-x-full"
//         } lg:translate-x-0`}
//       >
//         <div className="flex h-20 items-center justify-between border-b border-white/10 px-6">
//           <div className="flex items-center gap-3">
//             <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500 text-lg font-bold">
//               A
//             </div>
//             <div>
//               <h2 className="text-xl font-bold tracking-tight">ApplyTrack</h2>
//               <p className="text-xs text-slate-400">Career Workspace</p>
//             </div>
//           </div>

//           <button
//             onClick={() => setSidebarOpen(false)}
//             className="rounded-lg p-2 text-slate-400 hover:bg-white/10 lg:hidden"
//             aria-label="Close navigation"
//           >
//             ✕
//           </button>
//         </div>

//         <div className="px-4 pt-8">
//           <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-widest text-slate-500">
//             Workspace
//           </p>

//           <nav className="space-y-2">
//             {navigation.map((item) => (
//               <button
//                 key={item.id}
//                 onClick={() => handleNavigation(item.id)}
//                 className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-medium transition ${
//                   currentPage === item.id
//                     ? "bg-indigo-500 text-white shadow-lg shadow-indigo-950/30"
//                     : "text-slate-400 hover:bg-white/5 hover:text-white"
//                 }`}
//               >
//                 <span className="h-5 w-5 [&>svg]:h-full [&>svg]:w-full [&>svg]:stroke-[1.8]">
//                   {item.icon}
//                 </span>
//                 {item.label}
//               </button>
//             ))}
//           </nav>
//         </div>

//         <div className="mt-auto p-4">
//           <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
//             <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-500/20 text-indigo-300">
//               ✦
//             </div>
//             <h3 className="text-sm font-semibold">Stay on track</h3>
//             <p className="mt-1 text-xs leading-5 text-slate-400">
//               Every application is a step closer to your next opportunity.
//             </p>
//           </div>

//           <p className="mt-5 text-center text-xs text-slate-600">
//             ApplyTrack © 2026
//           </p>
//         </div>
//       </aside>
//     </>
//   );
// }

// export default Sidebar;

import { useEffect } from "react";

const iconProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": "true",
  focusable: "false",
  className: "h-full w-full",
};

const NAVIGATION = [
  {
    id: "dashboard",
    label: "Dashboard",
    icon: (
      <svg {...iconProps}>
        <rect x="3" y="3" width="7" height="9" rx="1" />
        <rect x="14" y="3" width="7" height="5" rx="1" />
        <rect x="14" y="12" width="7" height="9" rx="1" />
        <rect x="3" y="16" width="7" height="5" rx="1" />
      </svg>
    ),
  },
  {
    id: "applications",
    label: "Applications",
    icon: (
      <svg {...iconProps}>
        <rect x="3" y="4" width="18" height="17" rx="2" />
        <path d="M16 2v4M8 2v4M3 10h18" />
      </svg>
    ),
  },
  {
    id: "add",
    label: "Add Application",
    icon: (
      <svg {...iconProps}>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 8v8M8 12h8" />
      </svg>
    ),
  },
  {
    id: "profile",
    label: "My Profile",
    icon: (
      <svg {...iconProps}>
        <circle cx="12" cy="8" r="4" />
        <path d="M4 21a8 8 0 0 1 16 0" />
      </svg>
    ),
  },
];

function Sidebar({ currentPage, setCurrentPage, sidebarOpen, setSidebarOpen }) {
  // Close on Escape and lock background scroll while the mobile drawer is open
  useEffect(() => {
    if (!sidebarOpen) return;

    const onKeyDown = (e) => {
      if (e.key === "Escape") setSidebarOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [sidebarOpen, setSidebarOpen]);

  const handleNavigation = (page) => {
    setCurrentPage(page);
    setSidebarOpen(false);
  };

  return (
    <>
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-950/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      <aside
        id="app-sidebar"
        aria-label="Primary"
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col overflow-y-auto bg-slate-950 text-white transition-[transform,visibility] duration-300 lg:visible lg:translate-x-0 ${
          sidebarOpen ? "visible translate-x-0" : "invisible -translate-x-full"
        }`}
      >
        <div className="flex h-20 shrink-0 items-center justify-between border-b border-white/10 px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500 text-lg font-bold">
              A
            </div>
            <div>
              <h2 className="text-xl font-bold tracking-tight">ApplyTrack</h2>
              <p className="text-xs text-slate-400">Career Workspace</p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="rounded-lg p-2 text-slate-400 hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-indigo-400 lg:hidden"
            aria-label="Close navigation"
          >
            <span aria-hidden="true">✕</span>
          </button>
        </div>

        <div className="px-4 pt-8">
          <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-widest text-slate-500">
            Workspace
          </p>

          <nav aria-label="Workspace" className="space-y-2">
            {NAVIGATION.map((item) => {
              const active = currentPage === item.id;
              return (
                <button
                  type="button"
                  key={item.id}
                  onClick={() => handleNavigation(item.id)}
                  aria-current={active ? "page" : undefined}
                  className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-medium transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-indigo-400 ${
                    active
                      ? "bg-indigo-500 text-white shadow-lg shadow-indigo-950/30"
                      : "text-slate-400 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <span className="h-5 w-5 shrink-0">{item.icon}</span>
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="mt-auto p-4">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <div
              className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-500/20 text-indigo-300"
              aria-hidden="true"
            >
              ✦
            </div>
            <h3 className="text-sm font-semibold">Stay on track</h3>
            <p className="mt-1 text-xs leading-5 text-slate-400">
              Every application is a step closer to your next opportunity.
            </p>
          </div>

          <p className="mt-5 text-center text-xs text-slate-500">
            ApplyTrack © {new Date().getFullYear()}
          </p>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
