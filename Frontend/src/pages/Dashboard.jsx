
// // import { useEffect, useState } from "react";
// // import {
// //   getDashboardStats,
// //   getApplications,
// // } from "../services/applicationService";

// // function Dashboard() {
// //   const [stats, setStats] = useState({
// //     total: 0,
// //     Applied: 0,
// //     Interview: 0,
// //     Offered: 0,
// //     Rejected: 0,
// //   });

// //   const [applications, setApplications] = useState([]);
// //   const [loading, setLoading] = useState(true);
// //   const [error, setError] = useState("");

// //   useEffect(() => {
// //     const fetchDashboardData = async () => {
// //       try {
// //         setError("");

// //         const [statsResponse, applicationsResponse] = await Promise.all([
// //           getDashboardStats(),
// //           getApplications(),
// //         ]);

// //         setStats(statsResponse.data);
// //         setApplications(applicationsResponse.data.slice(0, 5));
// //       } catch (err) {
// //         console.error("Dashboard error:", err);
// //         setError("Unable to load dashboard data. Please try again.");
// //       } finally {
// //         setLoading(false);
// //       }
// //     };

// //     fetchDashboardData();
// //   }, []);

// //   const cards = [
// //     {
// //       title: "Total Applications",
// //       value: stats.total,
// //       description: "All tracked applications",
// //       icon: "total",
// //       color: "bg-indigo-50 text-indigo-600",
// //     },
// //     {
// //       title: "Applied",
// //       value: stats.Applied,
// //       description: "Applications submitted",
// //       icon: "applied",
// //       color: "bg-blue-50 text-blue-600",
// //     },
// //     {
// //       title: "Interviews",
// //       value: stats.Interview,
// //       description: "Interview opportunities",
// //       icon: "interview",
// //       color: "bg-amber-50 text-amber-600",
// //     },
// //     {
// //       title: "Offers",
// //       value: stats.Offered,
// //       description: "Offers received",
// //       icon: "offer",
// //       color: "bg-emerald-50 text-emerald-600",
// //     },
// //     {
// //       title: "Rejected",
// //       value: stats.Rejected,
// //       description: "Unsuccessful applications",
// //       icon: "rejected",
// //       color: "bg-rose-50 text-rose-600",
// //     },
// //   ];

// //   const statusStyles = {
// //     Applied: "bg-blue-50 text-blue-700 ring-blue-600/10",
// //     Interview: "bg-amber-50 text-amber-700 ring-amber-600/10",
// //     Offered: "bg-emerald-50 text-emerald-700 ring-emerald-600/10",
// //     Rejected: "bg-rose-50 text-rose-700 ring-rose-600/10",
// //   };

// //   const getInitials = (company = "") => {
// //     return company
// //       .trim()
// //       .split(/\s+/)
// //       .filter(Boolean)
// //       .slice(0, 2)
// //       .map((word) => word[0])
// //       .join("")
// //       .toUpperCase();
// //   };

// //   const getDate = (date) => {
// //     if (!date) return "Not available";

// //     const parsedDate = new Date(date);

// //     if (Number.isNaN(parsedDate.getTime())) {
// //       return "Not available";
// //     }

// //     return parsedDate.toLocaleDateString("en-IN", {
// //       day: "numeric",
// //       month: "short",
// //       year: "numeric",
// //     });
// //   };

// //   const getIcon = (icon) => {
// //     const common = {
// //       fill: "none",
// //       stroke: "currentColor",
// //       strokeWidth: "1.8",
// //       strokeLinecap: "round",
// //       strokeLinejoin: "round",
// //     };

// //     switch (icon) {
// //       case "total":
// //         return (
// //           <svg viewBox="0 0 24 24" {...common}>
// //             <rect x="3" y="4" width="18" height="16" rx="2" />
// //             <path d="M8 9h8M8 13h5M8 17h3" />
// //           </svg>
// //         );

// //       case "applied":
// //         return (
// //           <svg viewBox="0 0 24 24" {...common}>
// //             <path d="M12 20h9" />
// //             <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L8 18l-4 1 1-4Z" />
// //           </svg>
// //         );

// //       case "interview":
// //         return (
// //           <svg viewBox="0 0 24 24" {...common}>
// //             <path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8Z" />
// //           </svg>
// //         );

// //       case "offer":
// //         return (
// //           <svg viewBox="0 0 24 24" {...common}>
// //             <path d="m5 12 4 4L19 6" />
// //             <circle cx="12" cy="12" r="9" />
// //           </svg>
// //         );

// //       case "rejected":
// //         return (
// //           <svg viewBox="0 0 24 24" {...common}>
// //             <circle cx="12" cy="12" r="9" />
// //             <path d="m15 9-6 6m0-6 6 6" />
// //           </svg>
// //         );

// //       default:
// //         return null;
// //     }
// //   };

// //   if (loading) {
// //     return (
// //       <div className="flex min-h-[350px] items-center justify-center">
// //         <div className="flex flex-col items-center gap-3">
// //           <div className="h-9 w-9 animate-spin rounded-full border-4 border-indigo-100 border-t-indigo-600" />
// //           <p className="text-sm font-medium text-slate-500">
// //             Loading your dashboard...
// //           </p>
// //         </div>
// //       </div>
// //     );
// //   }

// //   if (error) {
// //     return (
// //       <div className="rounded-2xl border border-rose-200 bg-white p-8 text-center shadow-sm">
// //         <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-rose-50 text-xl text-rose-600">
// //           !
// //         </div>
// //         <h3 className="mt-4 font-semibold text-slate-900">
// //           Something went wrong
// //         </h3>
// //         <p className="mt-2 text-sm text-slate-500">{error}</p>
// //         <button
// //           onClick={() => window.location.reload()}
// //           className="mt-5 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
// //         >
// //           Try again
// //         </button>
// //       </div>
// //     );
// //   }

// //   return (
// //     <div className="space-y-8">

// //       {/* Welcome section */}
// //       <section className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-indigo-700 via-indigo-600 to-violet-600 px-6 py-8 text-white shadow-lg shadow-indigo-200/50 sm:px-8">
// //         <div className="relative z-10 max-w-xl">
// //           <p className="text-sm font-medium text-indigo-100">
// //             YOUR JOB SEARCH OVERVIEW
// //           </p>

// //           <h2 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
// //             Stay focused. Stay organized.
// //           </h2>

// //           <p className="mt-3 max-w-lg text-sm leading-6 text-indigo-100 sm:text-base">
// //             Keep track of your opportunities, monitor your progress,
// //             and take the next step towards your career goals.
// //           </p>

// //           <div className="mt-6 inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium">
// //             <span className="h-2 w-2 rounded-full bg-emerald-300" />
// //             {stats.total} applications tracked
// //           </div>
// //         </div>

// //         <div className="pointer-events-none absolute -right-12 -top-24 h-72 w-72 rounded-full border-[35px] border-white/10" />
// //         <div className="pointer-events-none absolute -bottom-32 right-36 h-64 w-64 rounded-full border-[25px] border-white/10" />
// //       </section>

// //       {/* Statistics */}
// //       <section>
// //         <div className="mb-5">
// //           <h2 className="text-lg font-bold tracking-tight text-slate-900">
// //             Application Overview
// //           </h2>
// //           <p className="mt-1 text-sm text-slate-500">
// //             A quick look at your job search activity.
// //           </p>
// //         </div>

// //         <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-5">
// //           {cards.map((card) => (
// //             <div
// //               key={card.title}
// //               className="group rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-lg hover:shadow-slate-200/50"
// //             >
// //               <div className="flex items-center justify-between">
// //                 <p className="text-sm font-medium text-slate-500">
// //                   {card.title}
// //                 </p>

// //                 <div
// //                   className={`flex h-11 w-11 items-center justify-center rounded-xl ${card.color}`}
// //                 >
// //                   <span className="h-5 w-5">
// //                     {getIcon(card.icon)}
// //                   </span>
// //                 </div>
// //               </div>

// //               <h3 className="mt-5 text-3xl font-bold tracking-tight text-slate-900">
// //                 {card.value}
// //               </h3>

// //               <p className="mt-2 text-xs font-medium text-slate-400">
// //                 {card.description}
// //               </p>
// //             </div>
// //           ))}
// //         </div>
// //       </section>

// //       {/* Recent applications */}
// //       <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
// //         <div className="flex flex-col justify-between gap-4 border-b border-slate-100 px-6 py-5 sm:flex-row sm:items-center">
// //           <div>
// //             <h2 className="text-lg font-bold tracking-tight text-slate-900">
// //               Recent Applications
// //             </h2>
// //             <p className="mt-1 text-sm text-slate-500">
// //               Keep an eye on your latest opportunities.
// //             </p>
// //           </div>

// //           <div className="flex w-fit items-center gap-2 rounded-lg bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-600">
// //             <span className="h-2 w-2 rounded-full bg-indigo-500" />
// //             Latest 5 records
// //           </div>
// //         </div>

// //         {applications.length === 0 ? (
// //           <div className="px-6 py-16 text-center">
// //             <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
// //               <svg
// //                 className="h-7 w-7"
// //                 viewBox="0 0 24 24"
// //                 fill="none"
// //                 stroke="currentColor"
// //                 strokeWidth="1.7"
// //               >
// //                 <rect x="3" y="4" width="18" height="17" rx="2" />
// //                 <path d="M16 2v4M8 2v4M3 10h18M12 14v4m-2-2h4" />
// //               </svg>
// //             </div>

// //             <h3 className="mt-4 font-semibold text-slate-800">
// //               No applications yet
// //             </h3>

// //             <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-slate-500">
// //               Start organizing your job search by adding your first
// //               application.
// //             </p>
// //           </div>
// //         ) : (
// //           <>
// //             {/* Desktop table */}
// //             <div className="hidden overflow-x-auto md:block">
// //               <table className="w-full text-left text-sm">
// //                 <thead className="bg-slate-50/80 text-xs uppercase tracking-wider text-slate-500">
// //                   <tr>
// //                     <th className="px-6 py-4 font-semibold">Company</th>
// //                     <th className="px-6 py-4 font-semibold">Position</th>
// //                     <th className="px-6 py-4 font-semibold">Applied Date</th>
// //                     <th className="px-6 py-4 font-semibold">Status</th>
// //                   </tr>
// //                 </thead>

// //                 <tbody className="divide-y divide-slate-100">
// //                   {applications.map((application) => (
// //                     <tr
// //                       key={application._id}
// //                       className="transition hover:bg-slate-50/80"
// //                     >
// //                       <td className="px-6 py-4">
// //                         <div className="flex items-center gap-3">
// //                           <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-sm font-bold text-indigo-600">
// //                             {getInitials(application.company)}
// //                           </div>

// //                           <span className="font-semibold text-slate-800">
// //                             {application.company}
// //                           </span>
// //                         </div>
// //                       </td>

// //                       <td className="px-6 py-4 font-medium text-slate-600">
// //                         {application.role}
// //                       </td>

// //                       <td className="px-6 py-4 text-slate-500">
// //                         {getDate(application.appliedDate)}
// //                       </td>

// //                       <td className="px-6 py-4">
// //                         <span
// //                           className={`inline-flex items-center rounded-full px-3 py-1.5 text-xs font-semibold ring-1 ring-inset ${
// //                             statusStyles[application.status] ||
// //                             "bg-slate-100 text-slate-600 ring-slate-200"
// //                           }`}
// //                         >
// //                           {application.status}
// //                         </span>
// //                       </td>
// //                     </tr>
// //                   ))}
// //                 </tbody>
// //               </table>
// //             </div>

// //             {/* Mobile application cards */}
// //             <div className="divide-y divide-slate-100 md:hidden">
// //               {applications.map((application) => (
// //                 <div
// //                   key={application._id}
// //                   className="flex items-start justify-between gap-3 p-5"
// //                 >
// //                   <div className="flex min-w-0 items-center gap-3">
// //                     <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-sm font-bold text-indigo-600">
// //                       {getInitials(application.company)}
// //                     </div>

// //                     <div className="min-w-0">
// //                       <p className="truncate font-semibold text-slate-800">
// //                         {application.company}
// //                       </p>
// //                       <p className="mt-1 truncate text-xs text-slate-500">
// //                         {application.role}
// //                       </p>
// //                       <p className="mt-1 text-xs text-slate-400">
// //                         {getDate(application.appliedDate)}
// //                       </p>
// //                     </div>
// //                   </div>

// //                   <span
// //                     className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold ${
// //                       statusStyles[application.status] ||
// //                       "bg-slate-100 text-slate-600"
// //                     }`}
// //                   >
// //                     {application.status}
// //                   </span>
// //                 </div>
// //               ))}
// //             </div>
// //           </>
// //         )}

// //         <div className="border-t border-slate-100 bg-slate-50/50 px-6 py-4">
// //           <p className="text-xs text-slate-500">
// //             Showing {applications.length} of your latest applications.
// //           </p>
// //         </div>
// //       </section>
// //     </div>
// //   );
// // }

// // export default Dashboard;
 
// import { useCallback, useEffect, useState } from "react";
// import {
//   getDashboardStats,
//   getApplications,
// } from "../services/applicationService";

// const initialStats = {
//   total: 0,
//   Applied: 0,
//   Interview: 0,
//   Offered: 0,
//   Rejected: 0,
// };

// const statusStyles = {
//   Applied: "bg-blue-50 text-blue-700 ring-blue-600/10",
//   Interview: "bg-amber-50 text-amber-700 ring-amber-600/10",
//   Offered: "bg-emerald-50 text-emerald-700 ring-emerald-600/10",
//   Rejected: "bg-rose-50 text-rose-700 ring-rose-600/10",
// };

// const statCards = [
//   {
//     title: "Total Applications",
//     key: "total",
//     description: "All tracked applications",
//     icon: "total",
//     color: "bg-indigo-50 text-indigo-600",
//   },
//   {
//     title: "Applied",
//     key: "Applied",
//     description: "Applications submitted",
//     icon: "applied",
//     color: "bg-blue-50 text-blue-600",
//   },
//   {
//     title: "Interviews",
//     key: "Interview",
//     description: "Interview opportunities",
//     icon: "interview",
//     color: "bg-amber-50 text-amber-600",
//   },
//   {
//     title: "Offers",
//     key: "Offered",
//     description: "Offers received",
//     icon: "offer",
//     color: "bg-emerald-50 text-emerald-600",
//   },
//   {
//     title: "Rejected",
//     key: "Rejected",
//     description: "Unsuccessful applications",
//     icon: "rejected",
//     color: "bg-rose-50 text-rose-600",
//   },
// ];

// function StatIcon({ type }) {
//   const common = {
//     fill: "none",
//     stroke: "currentColor",
//     strokeWidth: 1.8,
//     strokeLinecap: "round",
//     strokeLinejoin: "round",
//   };

//   const icons = {
//     total: (
//       <>
//         <rect x="3" y="4" width="18" height="16" rx="2" />
//         <path d="M8 9h8M8 13h5M8 17h3" />
//       </>
//     ),
//     applied: (
//       <>
//         <path d="M12 20h9" />
//         <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L8 18l-4 1 1-4Z" />
//       </>
//     ),
//     interview: (
//       <>
//         <path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8Z" />
//       </>
//     ),
//     offer: (
//       <>
//         <path d="m5 12 4 4L19 6" />
//         <circle cx="12" cy="12" r="9" />
//       </>
//     ),
//     rejected: (
//       <>
//         <circle cx="12" cy="12" r="9" />
//         <path d="m15 9-6 6m0-6 6 6" />
//       </>
//     ),
//   };

//   return (
//     <svg
//       viewBox="0 0 24 24"
//       className="h-5 w-5"
//       aria-hidden="true"
//       {...common}
//     >
//       {icons[type]}
//     </svg>
//   );
// }

// function getInitials(company = "") {
//   return company
//     .trim()
//     .split(/\s+/)
//     .filter(Boolean)
//     .slice(0, 2)
//     .map((word) => word[0])
//     .join("")
//     .toUpperCase() || "?";
// }

// function getDate(date) {
//   if (!date) return "Not available";

//   const parsedDate = new Date(date);

//   if (Number.isNaN(parsedDate.getTime())) {
//     return "Not available";
//   }

//   return parsedDate.toLocaleDateString("en-IN", {
//     day: "numeric",
//     month: "short",
//     year: "numeric",
//   });
// }

// function StatusBadge({ status }) {
//   return (
//     <span
//       className={`inline-flex items-center rounded-full px-3 py-1.5 text-xs font-semibold ring-1 ring-inset ${
//         statusStyles[status] || "bg-slate-100 text-slate-600 ring-slate-200"
//       }`}
//     >
//       <span className="mr-1.5 h-1.5 w-1.5 rounded-full bg-current" />
//       {status || "Unknown"}
//     </span>
//   );
// }

// function LoadingState() {
//   return (
//     <div className="space-y-6 animate-pulse">
//       <div className="h-48 rounded-2xl bg-slate-200" />

//       <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-5">
//         {Array.from({ length: 5 }).map((_, index) => (
//           <div key={index} className="h-36 rounded-2xl bg-slate-200" />
//         ))}
//       </div>

//       <div className="h-72 rounded-2xl bg-slate-200" />
//     </div>
//   );
// }

// function Dashboard() {
//   const [stats, setStats] = useState(initialStats);
//   const [applications, setApplications] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   const fetchDashboardData = useCallback(async () => {
//     try {
//       setError("");
//       setLoading(true);

//       const [statsResponse, applicationsResponse] = await Promise.all([
//         getDashboardStats(),
//         getApplications(),
//       ]);

//       setStats({
//         ...initialStats,
//         ...(statsResponse?.data || {}),
//       });

//       const applicationList = Array.isArray(applicationsResponse?.data)
//         ? applicationsResponse.data
//         : [];

//       setApplications(applicationList.slice(0, 5));
//     } catch (err) {
//       console.error("Dashboard error:", err);
//       setError("Unable to load dashboard data. Please try again.");
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     fetchDashboardData();
//   }, [fetchDashboardData]);

//   if (loading) {
//     return (
//       <div className="mx-auto w-full max-w-7xl">
//         <LoadingState />
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="flex min-h-[350px] items-center justify-center">
//         <div className="w-full max-w-md rounded-2xl border border-rose-100 bg-white p-8 text-center shadow-sm">
//           <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-rose-50 text-2xl font-bold text-rose-600">
//             !
//           </div>

//           <h2 className="mt-5 text-lg font-bold text-slate-900">
//             Something went wrong
//           </h2>

//           <p className="mt-2 text-sm leading-6 text-slate-500">
//             {error}
//           </p>

//           <button
//             type="button"
//             onClick={fetchDashboardData}
//             className="mt-6 inline-flex items-center justify-center rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 focus:outline-none focus:ring-4 focus:ring-indigo-100"
//           >
//             Try again
//           </button>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="mx-auto w-full max-w-7xl space-y-8">
//       {/* Welcome section */}
//       <section className="relative isolate overflow-hidden rounded-2xl bg-gradient-to-br from-indigo-700 via-indigo-600 to-violet-600 px-6 py-8 text-white shadow-lg shadow-indigo-200/40 sm:px-9 sm:py-10">
//         <div className="relative z-10 max-w-2xl">
//           <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold tracking-wide text-indigo-50">
//             <span className="h-2 w-2 rounded-full bg-emerald-300" />
//             YOUR JOB SEARCH OVERVIEW
//           </div>

//           <h1 className="mt-5 text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl">
//             Stay focused. Stay organized.
//           </h1>

//           <p className="mt-3 max-w-xl text-sm leading-6 text-indigo-100 sm:text-base">
//             Keep track of your opportunities, monitor your progress, and take
//             the next step towards your career goals.
//           </p>

//           <div className="mt-7 inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-sm font-medium text-white backdrop-blur-sm">
//             <svg
//               className="h-4 w-4"
//               viewBox="0 0 24 24"
//               fill="none"
//               stroke="currentColor"
//               strokeWidth="2"
//               aria-hidden="true"
//             >
//               <path d="M5 12h14M12 5l7 7-7 7" />
//             </svg>
//             {stats.total} applications tracked
//           </div>
//         </div>

//         <div className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full border-[35px] border-white/10" />
//         <div className="pointer-events-none absolute -bottom-36 right-32 h-64 w-64 rounded-full border-[25px] border-white/10" />
//         <div className="pointer-events-none absolute bottom-8 right-12 hidden h-20 w-20 rounded-full bg-white/5 blur-xl sm:block" />
//       </section>

//       {/* Statistics */}
//       <section>
//         <div className="mb-5">
//           <h2 className="text-lg font-bold tracking-tight text-slate-900 sm:text-xl">
//             Application Overview
//           </h2>
//           <p className="mt-1 text-sm text-slate-500">
//             A quick look at your job search activity.
//           </p>
//         </div>

//         <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-5">
//           {statCards.map((card) => (
//             <article
//               key={card.key}
//               className="group rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-lg hover:shadow-slate-200/50"
//             >
//               <div className="flex items-center justify-between gap-3">
//                 <p className="text-sm font-medium text-slate-500">
//                   {card.title}
//                 </p>

//                 <div
//                   className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition duration-200 group-hover:scale-105 ${card.color}`}
//                 >
//                   <StatIcon type={card.icon} />
//                 </div>
//               </div>

//               <h3 className="mt-5 text-3xl font-bold tracking-tight text-slate-900">
//                 {stats[card.key] ?? 0}
//               </h3>

//               <p className="mt-2 text-xs font-medium text-slate-400">
//                 {card.description}
//               </p>
//             </article>
//           ))}
//         </div>
//       </section>

//       {/* Recent applications */}
//       <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
//         <div className="flex flex-col justify-between gap-3 border-b border-slate-100 px-5 py-5 sm:flex-row sm:items-center sm:px-6">
//           <div>
//             <h2 className="text-lg font-bold tracking-tight text-slate-900">
//               Recent Applications
//             </h2>
//             <p className="mt-1 text-sm text-slate-500">
//               Keep an eye on your latest opportunities.
//             </p>
//           </div>

//           <div className="flex w-fit items-center gap-2 rounded-lg bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-600">
//             <span className="h-2 w-2 rounded-full bg-indigo-500" />
//             Latest {applications.length} records
//           </div>
//         </div>

//         {applications.length === 0 ? (
//           <div className="px-6 py-16 text-center">
//             <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
//               <svg
//                 className="h-8 w-8"
//                 viewBox="0 0 24 24"
//                 fill="none"
//                 stroke="currentColor"
//                 strokeWidth="1.7"
//                 aria-hidden="true"
//               >
//                 <rect x="3" y="4" width="18" height="17" rx="2" />
//                 <path d="M16 2v4M8 2v4M3 10h18M12 14v4m-2-2h4" />
//               </svg>
//             </div>

//             <h3 className="mt-5 font-semibold text-slate-900">
//               No applications yet
//             </h3>

//             <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-slate-500">
//               Start organizing your job search by adding your first
//               application. Your recent activity will appear here.
//             </p>
//           </div>
//         ) : (
//           <>
//             {/* Desktop table */}
//             <div className="hidden overflow-x-auto md:block">
//               <table className="w-full text-left text-sm">
//                 <thead className="bg-slate-50/80 text-xs uppercase tracking-wider text-slate-500">
//                   <tr>
//                     <th className="px-6 py-4 font-semibold">Company</th>
//                     <th className="px-6 py-4 font-semibold">Position</th>
//                     <th className="px-6 py-4 font-semibold">Applied Date</th>
//                     <th className="px-6 py-4 font-semibold">Status</th>
//                   </tr>
//                 </thead>

//                 <tbody className="divide-y divide-slate-100">
//                   {applications.map((application) => (
//                     <tr
//                       key={application._id}
//                       className="transition-colors duration-150 hover:bg-slate-50/80"
//                     >
//                       <td className="px-6 py-4">
//                         <div className="flex items-center gap-3">
//                           <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-sm font-bold text-indigo-600">
//                             {getInitials(application.company)}
//                           </div>

//                           <span className="font-semibold text-slate-800">
//                             {application.company || "Unknown company"}
//                           </span>
//                         </div>
//                       </td>

//                       <td className="px-6 py-4 font-medium text-slate-600">
//                         {application.role || "Not specified"}
//                       </td>

//                       <td className="whitespace-nowrap px-6 py-4 text-slate-500">
//                         {getDate(application.appliedDate)}
//                       </td>

//                       <td className="px-6 py-4">
//                         <StatusBadge status={application.status} />
//                       </td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </div>

//             {/* Mobile cards */}
//             <div className="divide-y divide-slate-100 md:hidden">
//               {applications.map((application) => (
//                 <article
//                   key={application._id}
//                   className="flex items-start justify-between gap-3 p-5 transition-colors hover:bg-slate-50/70"
//                 >
//                   <div className="flex min-w-0 items-center gap-3">
//                     <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-sm font-bold text-indigo-600">
//                       {getInitials(application.company)}
//                     </div>

//                     <div className="min-w-0">
//                       <p className="truncate font-semibold text-slate-800">
//                         {application.company || "Unknown company"}
//                       </p>

//                       <p className="mt-1 truncate text-sm text-slate-500">
//                         {application.role || "Not specified"}
//                       </p>

//                       <p className="mt-1 text-xs text-slate-400">
//                         Applied {getDate(application.appliedDate)}
//                       </p>
//                     </div>
//                   </div>

//                   <div className="shrink-0">
//                     <StatusBadge status={application.status} />
//                   </div>
//                 </article>
//               ))}
//             </div>
//           </>
//         )}

//         <div className="border-t border-slate-100 bg-slate-50/50 px-5 py-4 sm:px-6">
//           <p className="text-xs text-slate-500">
//             Showing {applications.length} of your latest applications.
//           </p>
//         </div>
//       </section>
//     </div>
//   );
// }

// export default Dashboard;

import { useCallback, useEffect, useState } from "react";
import {
  getDashboardStats,
  getApplications,
} from "../services/applicationService";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const initialStats = {
  total: 0,
  Applied: 0,
  Interview: 0,
  Offered: 0,
  Rejected: 0,
  rates: {
    interviewRate: 0,
    offerRate: 0,
    rejectionRate: 0,
  },
  monthlyTrend: [],
  statusDistribution: [],
};

const statusStyles = {
  Applied: "bg-blue-50 text-blue-700 ring-blue-600/10",
  Interview: "bg-amber-50 text-amber-700 ring-amber-600/10",
  Offered: "bg-emerald-50 text-emerald-700 ring-emerald-600/10",
  Rejected: "bg-rose-50 text-rose-700 ring-rose-600/10",
};

const chartColors = {
  Applied: "#3B82F6",
  Interview: "#F59E0B",
  Offered: "#10B981",
  Rejected: "#F43F5E",
};

const statCards = [
  {
    title: "Total Applications",
    key: "total",
    description: "All tracked applications",
    icon: "total",
    color: "bg-indigo-50 text-indigo-600",
  },
  {
    title: "Applied",
    key: "Applied",
    description: "Applications submitted",
    icon: "applied",
    color: "bg-blue-50 text-blue-600",
  },
  {
    title: "Interviews",
    key: "Interview",
    description: "Interview opportunities",
    icon: "interview",
    color: "bg-amber-50 text-amber-600",
  },
  {
    title: "Offers",
    key: "Offered",
    description: "Offers received",
    icon: "offer",
    color: "bg-emerald-50 text-emerald-600",
  },
  {
    title: "Rejected",
    key: "Rejected",
    description: "Unsuccessful applications",
    icon: "rejected",
    color: "bg-rose-50 text-rose-600",
  },
];

const performanceCards = [
  {
    title: "Interview Rate",
    key: "interviewRate",
    description: "Applications reaching interview",
    color: "text-amber-600",
    background: "bg-amber-50",
  },
  {
    title: "Offer Rate",
    key: "offerRate",
    description: "Applications resulting in offers",
    color: "text-emerald-600",
    background: "bg-emerald-50",
  },
  {
    title: "Rejection Rate",
    key: "rejectionRate",
    description: "Applications marked rejected",
    color: "text-rose-600",
    background: "bg-rose-50",
  },
];

function StatIcon({ type }) {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round",
    strokeLinejoin: "round",
  };

  const icons = {
    total: (
      <>
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <path d="M8 9h8M8 13h5M8 17h3" />
      </>
    ),
    applied: (
      <>
        <path d="M12 20h9" />
        <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L8 18l-4 1 1-4Z" />
      </>
    ),
    interview: (
      <path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8Z" />
    ),
    offer: (
      <>
        <path d="m5 12 4 4L19 6" />
        <circle cx="12" cy="12" r="9" />
      </>
    ),
    rejected: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="m15 9-6 6m0-6 6 6" />
      </>
    ),
  };

  return (
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5"
      aria-hidden="true"
      {...common}
    >
      {icons[type]}
    </svg>
  );
}

function getInitials(company = "") {
  return (
    company
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((word) => word[0])
      .join("")
      .toUpperCase() || "?"
  );
}

function getDate(date) {
  if (!date) return "Not available";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "Not available";
  }

  return parsedDate.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function formatMonth(month) {
  if (!month || typeof month !== "string") return month;

  const date = new Date(`${month}-01T00:00:00Z`);

  if (Number.isNaN(date.getTime())) return month;

  return date.toLocaleDateString("en-IN", {
    month: "short",
    timeZone: "UTC",
  });
}

function StatusBadge({ status }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1.5 text-xs font-semibold ring-1 ring-inset ${
        statusStyles[status] || "bg-slate-100 text-slate-600 ring-slate-200"
      }`}
    >
      <span className="mr-1.5 h-1.5 w-1.5 rounded-full bg-current" />
      {status || "Unknown"}
    </span>
  );
}

function LoadingState() {
  return (
    <div className="space-y-6 animate-pulse">
      <div className="h-48 rounded-2xl bg-slate-200" />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-5">
        {Array.from({ length: 5 }).map((_, index) => (
          <div key={index} className="h-36 rounded-2xl bg-slate-200" />
        ))}
      </div>

      <div className="h-72 rounded-2xl bg-slate-200" />
    </div>
  );
}

function Dashboard() {
  const [stats, setStats] = useState(initialStats);
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchDashboardData = useCallback(async () => {
    try {
      setError("");
      setLoading(true);

      const [statsResponse, applicationsResponse] = await Promise.all([
        getDashboardStats(),
        getApplications(),
      ]);

      const analytics = statsResponse?.data || {};

      setStats({
        ...initialStats,
        ...analytics,
        rates: {
          ...initialStats.rates,
          ...(analytics.rates || {}),
        },
        monthlyTrend: Array.isArray(analytics.monthlyTrend)
          ? analytics.monthlyTrend
          : [],
        statusDistribution: Array.isArray(analytics.statusDistribution)
          ? analytics.statusDistribution
          : [],
      });

      const applicationList = Array.isArray(applicationsResponse?.data)
        ? applicationsResponse.data
        : [];

      setApplications(applicationList.slice(0, 5));
    } catch (err) {
      console.error("Dashboard error:", err);
      setError("Unable to load dashboard data. Please try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchDashboardData();
  }, [fetchDashboardData]);

  if (loading) {
    return (
      <div className="mx-auto w-full max-w-7xl">
        <LoadingState />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-[350px] items-center justify-center">
        <div className="w-full max-w-md rounded-2xl border border-rose-100 bg-white p-8 text-center shadow-sm">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-rose-50 text-2xl font-bold text-rose-600">
            !
          </div>

          <h2 className="mt-5 text-lg font-bold text-slate-900">
            Something went wrong
          </h2>

          <p className="mt-2 text-sm leading-6 text-slate-500">{error}</p>

          <button
            type="button"
            onClick={fetchDashboardData}
            className="mt-6 inline-flex items-center justify-center rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 focus:outline-none focus:ring-4 focus:ring-indigo-100"
          >
            Try again
          </button>
        </div>
      </div>
    );
  }

  const chartData = stats.monthlyTrend.map((item) => ({
    ...item,
    label: formatMonth(item.month),
  }));

  const distributionData = stats.statusDistribution.filter(
    (item) => item.count > 0
  );

  return (
    <div className="mx-auto w-full max-w-7xl space-y-8">
      {/* Welcome section */}
      <section className="relative isolate overflow-hidden rounded-2xl bg-gradient-to-br from-indigo-700 via-indigo-600 to-violet-600 px-6 py-8 text-white shadow-lg shadow-indigo-200/40 sm:px-9 sm:py-10">
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold tracking-wide text-indigo-50">
            <span className="h-2 w-2 rounded-full bg-emerald-300" />
            YOUR JOB SEARCH OVERVIEW
          </div>

          <h1 className="mt-5 text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl">
            Stay focused. Stay organized.
          </h1>

          <p className="mt-3 max-w-xl text-sm leading-6 text-indigo-100 sm:text-base">
            Keep track of your opportunities, monitor your progress, and take
            the next step towards your career goals.
          </p>

          <div className="mt-7 inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-sm font-medium text-white backdrop-blur-sm">
            {stats.total} applications tracked
          </div>
        </div>

        <div className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full border-[35px] border-white/10" />
        <div className="pointer-events-none absolute -bottom-36 right-32 h-64 w-64 rounded-full border-[25px] border-white/10" />
      </section>

      {/* Existing statistics */}
      <section>
        <div className="mb-5">
          <h2 className="text-lg font-bold tracking-tight text-slate-900 sm:text-xl">
            Application Overview
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            A quick look at your job search activity.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-5">
          {statCards.map((card) => (
            <article
              key={card.key}
              className="group rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-lg hover:shadow-slate-200/50"
            >
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm font-medium text-slate-500">
                  {card.title}
                </p>

                <div
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${card.color}`}
                >
                  <StatIcon type={card.icon} />
                </div>
              </div>

              <h3 className="mt-5 text-3xl font-bold tracking-tight text-slate-900">
                {stats[card.key] ?? 0}
              </h3>

              <p className="mt-2 text-xs font-medium text-slate-400">
                {card.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Performance metrics */}
      <section>
        <div className="mb-5">
          <h2 className="text-lg font-bold tracking-tight text-slate-900 sm:text-xl">
            Job Search Performance
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Understand how your applications are progressing.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {performanceCards.map((card) => (
            <article
              key={card.key}
              className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm"
            >
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm font-medium text-slate-500">
                  {card.title}
                </p>
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-xl ${card.background} ${card.color}`}
                >
                  <span className="text-lg font-bold">%</span>
                </div>
              </div>

              <p className={`mt-5 text-3xl font-bold ${card.color}`}>
                {Number(stats.rates[card.key] || 0).toFixed(1)}%
              </p>

              <p className="mt-2 text-xs text-slate-400">
                {card.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Analytics charts */}
      <section>
        <div className="mb-5">
          <h2 className="text-lg font-bold tracking-tight text-slate-900 sm:text-xl">
            Application Analytics
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Visualize your application activity and current status.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 xl:grid-cols-5">
          {/* Monthly trend */}
          <article className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm xl:col-span-3 sm:p-6">
            <div className="mb-6">
              <h3 className="font-bold text-slate-900">
                Application Trend
              </h3>
              <p className="mt-1 text-xs text-slate-500">
                Applications submitted over the last six months
              </p>
            </div>

            {chartData.length === 0 ? (
              <div className="flex h-64 items-center justify-center text-sm text-slate-400">
                No monthly analytics available yet.
              </div>
            ) : (
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart
                    data={chartData}
                    margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
                  >
                    <defs>
                      <linearGradient
                        id="applicationGradient"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop
                          offset="0%"
                          stopColor="#6366F1"
                          stopOpacity={0.25}
                        />
                        <stop
                          offset="95%"
                          stopColor="#6366F1"
                          stopOpacity={0}
                        />
                      </linearGradient>
                    </defs>

                    <CartesianGrid
                      strokeDasharray="3 3"
                      vertical={false}
                      stroke="#E2E8F0"
                    />

                    <XAxis
                      dataKey="label"
                      tick={{ fill: "#94A3B8", fontSize: 12 }}
                      axisLine={false}
                      tickLine={false}
                    />

                    <YAxis
                      allowDecimals={false}
                      tick={{ fill: "#94A3B8", fontSize: 12 }}
                      axisLine={false}
                      tickLine={false}
                    />

                    <Tooltip
                      contentStyle={{
                        borderRadius: "12px",
                        border: "1px solid #E2E8F0",
                        boxShadow: "0 4px 15px rgba(0,0,0,0.06)",
                      }}
                      formatter={(value) => [
                        value,
                        "Applications",
                      ]}
                    />

                    <Area
                      type="monotone"
                      dataKey="count"
                      stroke="#6366F1"
                      strokeWidth={3}
                      fill="url(#applicationGradient)"
                      activeDot={{ r: 6 }}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            )}
          </article>

          {/* Status distribution */}
          <article className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm xl:col-span-2 sm:p-6">
            <div className="mb-4">
              <h3 className="font-bold text-slate-900">
                Status Distribution
              </h3>
              <p className="mt-1 text-xs text-slate-500">
                Breakdown of your applications
              </p>
            </div>

            {distributionData.length === 0 ? (
              <div className="flex h-64 items-center justify-center text-sm text-slate-400">
                No applications to display.
              </div>
            ) : (
              <>
                <div className="h-52 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={distributionData}
                        dataKey="count"
                        nameKey="status"
                        cx="50%"
                        cy="50%"
                        innerRadius={55}
                        outerRadius={82}
                        paddingAngle={4}
                      >
                        {distributionData.map((entry) => (
                          <Cell
                            key={entry.status}
                            fill={chartColors[entry.status] || "#94A3B8"}
                          />
                        ))}
                      </Pie>

                      <Tooltip
                        formatter={(value, name) => [value, name]}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>

                <div className="mt-3 grid grid-cols-2 gap-3">
                  {stats.statusDistribution.map((item) => (
                    <div
                      key={item.status}
                      className="flex items-center gap-2 text-sm"
                    >
                      <span
                        className="h-2.5 w-2.5 shrink-0 rounded-full"
                        style={{
                          backgroundColor:
                            chartColors[item.status] || "#94A3B8",
                        }}
                      />
                      <span className="text-slate-500">
                        {item.status}
                      </span>
                      <span className="ml-auto font-semibold text-slate-800">
                        {item.count}
                      </span>
                    </div>
                  ))}
                </div>
              </>
            )}
          </article>
        </div>
      </section>

      {/* Recent applications - existing feature preserved */}
      <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
        <div className="flex flex-col justify-between gap-3 border-b border-slate-100 px-5 py-5 sm:flex-row sm:items-center sm:px-6">
          <div>
            <h2 className="text-lg font-bold tracking-tight text-slate-900">
              Recent Applications
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Keep an eye on your latest opportunities.
            </p>
          </div>

          <div className="flex w-fit items-center gap-2 rounded-lg bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-600">
            <span className="h-2 w-2 rounded-full bg-indigo-500" />
            Latest {applications.length} records
          </div>
        </div>

        {applications.length === 0 ? (
          <div className="px-6 py-16 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
              <svg
                className="h-8 w-8"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                aria-hidden="true"
              >
                <rect x="3" y="4" width="18" height="17" rx="2" />
                <path d="M16 2v4M8 2v4M3 10h18M12 14v4m-2-2h4" />
              </svg>
            </div>

            <h3 className="mt-5 font-semibold text-slate-900">
              No applications yet
            </h3>

            <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-slate-500">
              Start organizing your job search by adding your first
              application. Your recent activity will appear here.
            </p>
          </div>
        ) : (
          <>
            <div className="hidden overflow-x-auto md:block">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50/80 text-xs uppercase tracking-wider text-slate-500">
                  <tr>
                    <th className="px-6 py-4 font-semibold">Company</th>
                    <th className="px-6 py-4 font-semibold">Position</th>
                    <th className="px-6 py-4 font-semibold">Applied Date</th>
                    <th className="px-6 py-4 font-semibold">Status</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {applications.map((application) => (
                    <tr
                      key={application._id}
                      className="transition-colors duration-150 hover:bg-slate-50/80"
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-sm font-bold text-indigo-600">
                            {getInitials(application.company)}
                          </div>

                          <span className="font-semibold text-slate-800">
                            {application.company || "Unknown company"}
                          </span>
                        </div>
                      </td>

                      <td className="px-6 py-4 font-medium text-slate-600">
                        {application.role || "Not specified"}
                      </td>

                      <td className="whitespace-nowrap px-6 py-4 text-slate-500">
                        {getDate(application.appliedDate)}
                      </td>

                      <td className="px-6 py-4">
                        <StatusBadge status={application.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="divide-y divide-slate-100 md:hidden">
              {applications.map((application) => (
                <article
                  key={application._id}
                  className="flex items-start justify-between gap-3 p-5 transition-colors hover:bg-slate-50/70"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-sm font-bold text-indigo-600">
                      {getInitials(application.company)}
                    </div>

                    <div className="min-w-0">
                      <p className="truncate font-semibold text-slate-800">
                        {application.company || "Unknown company"}
                      </p>

                      <p className="mt-1 truncate text-sm text-slate-500">
                        {application.role || "Not specified"}
                      </p>

                      <p className="mt-1 text-xs text-slate-400">
                        Applied {getDate(application.appliedDate)}
                      </p>
                    </div>
                  </div>

                  <div className="shrink-0">
                    <StatusBadge status={application.status} />
                  </div>
                </article>
              ))}
            </div>
          </>
        )}

        <div className="border-t border-slate-100 bg-slate-50/50 px-5 py-4 sm:px-6">
          <p className="text-xs text-slate-500">
            Showing {applications.length} of your latest applications.
          </p>
        </div>
      </section>
    </div>
  );
}

export default Dashboard;
