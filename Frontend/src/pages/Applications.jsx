 
// import { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import {
//   getApplications,
//   updateApplication,
//   deleteApplication,
// } from "../services/applicationService";

// const initialForm = {
//   company: "",
//   role: "",
//   location: "",
//   jobType: "Full-time",
//   status: "Applied",
//   appliedDate: "",
//   jobLink: "",
//   notes: "",
// };

// const statuses = ["Applied", "Interview", "Offered", "Rejected"];

// const statusStyles = {
//   Applied: "bg-blue-50 text-blue-700 ring-blue-200",
//   Interview: "bg-amber-50 text-amber-700 ring-amber-200",
//   Offered: "bg-emerald-50 text-emerald-700 ring-emerald-200",
//   Rejected: "bg-rose-50 text-rose-700 ring-rose-200",
// };

// const inputClass =
//   "mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10";

// function StatusBadge({ status }) {
//   return (
//     <span
//       className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold ring-1 ${
//         statusStyles[status] || "bg-slate-100 text-slate-600 ring-slate-200"
//       }`}
//     >
//       <span className="h-1.5 w-1.5 rounded-full bg-current" />
//       {status || "Unknown"}
//     </span>
//   );
// }

// function StatCard({ label, count, icon, color }) {
//   return (
//     <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-md">
//       <div className="flex items-center justify-between gap-3">
//         <div>
//           <p className="text-sm font-medium text-slate-500">{label}</p>
//           <p className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
//             {count}
//           </p>
//         </div>

//         <div
//           className={`flex h-12 w-12 items-center justify-center rounded-2xl text-xl ${color}`}
//         >
//           {icon}
//         </div>
//       </div>
//     </div>
//   );
// }

// function CompanyAvatar({ company }) {
//   return (
//     <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 text-base font-bold text-white shadow-sm">
//       {company?.charAt(0).toUpperCase() || "C"}
//     </div>
//   );
// }

// function Applications() {
//   const navigate = useNavigate();

//   const [applications, setApplications] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");
//   const [message, setMessage] = useState("");

//   const [search, setSearch] = useState("");
//   const [statusFilter, setStatusFilter] = useState("All");

//   const [editingApplication, setEditingApplication] = useState(null);
//   const [formData, setFormData] = useState(initialForm);

//   const [saving, setSaving] = useState(false);
//   const [deletingId, setDeletingId] = useState(null);

//   // Fetch applications
//   const fetchApplications = async () => {
//     try {
//       setError("");

//       const response = await getApplications();
//       setApplications(Array.isArray(response.data) ? response.data : []);
//     } catch (err) {
//       console.error(err);
//       setError(
//         err.response?.data?.message || "Unable to load applications."
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchApplications();
//   }, []);

//   // Navigate to application details
//   const handleViewDetails = (id) => {
//     navigate(`/dashboard/applications/${id}`);
//   };

//   // Format date safely
//   const formatDate = (date) => {
//     if (!date) return "Not specified";

//     const parsedDate = new Date(date);

//     if (Number.isNaN(parsedDate.getTime())) return "Not specified";

//     return parsedDate.toLocaleDateString("en-IN", {
//       day: "numeric",
//       month: "short",
//       year: "numeric",
//     });
//   };

//   // Open edit modal
//   const handleEdit = (application) => {
//     setEditingApplication(application);

//     setFormData({
//       company: application.company || "",
//       role: application.role || "",
//       location: application.location || "",
//       jobType: application.jobType || "Full-time",
//       status: application.status || "Applied",
//       appliedDate: application.appliedDate
//         ? new Date(application.appliedDate).toISOString().split("T")[0]
//         : "",
//       jobLink: application.jobLink || "",
//       notes: application.notes || "",
//     });

//     setMessage("");
//     setError("");
//   };

//   // Close edit modal
//   const closeEditModal = () => {
//     if (saving) return;

//     setEditingApplication(null);
//     setFormData(initialForm);
//     setError("");
//   };

//   // Handle form changes
//   const handleChange = (e) => {
//     const { name, value } = e.target;

//     setFormData((previous) => ({
//       ...previous,
//       [name]: value,
//     }));
//   };

//   // Update application
//   const handleUpdate = async (e) => {
//     e.preventDefault();

//     if (!formData.company.trim() || !formData.role.trim()) {
//       setError("Company name and job role are required.");
//       return;
//     }

//     try {
//       setSaving(true);
//       setError("");
//       setMessage("");

//       await updateApplication(editingApplication._id, {
//         ...formData,
//         company: formData.company.trim(),
//         role: formData.role.trim(),
//       });

//       setEditingApplication(null);
//       setFormData(initialForm);
//       setMessage("Application updated successfully!");

//       await fetchApplications();
//     } catch (err) {
//       console.error(err);
//       setError(
//         err.response?.data?.message || "Unable to update application."
//       );
//     } finally {
//       setSaving(false);
//     }
//   };

//   // Delete application
//   const handleDelete = async (id, company) => {
//     const confirmed = window.confirm(
//       `Are you sure you want to delete the application at ${company}? This action cannot be undone.`
//     );

//     if (!confirmed) return;

//     try {
//       setDeletingId(id);
//       setError("");
//       setMessage("");

//       await deleteApplication(id);

//       setApplications((previous) =>
//         previous.filter((application) => application._id !== id)
//       );

//       setMessage("Application deleted successfully!");
//     } catch (err) {
//       console.error(err);
//       setError("Unable to delete application. Please try again.");
//     } finally {
//       setDeletingId(null);
//     }
//   };

//   // Search and filter
//   const filteredApplications = applications.filter((application) => {
//     const searchText = search.trim().toLowerCase();

//     const matchesSearch =
//       (application.company || "").toLowerCase().includes(searchText) ||
//       (application.role || "").toLowerCase().includes(searchText) ||
//       (application.location || "").toLowerCase().includes(searchText);

//     const matchesStatus =
//       statusFilter === "All" || application.status === statusFilter;

//     return matchesSearch && matchesStatus;
//   });

//   // Dashboard statistics
//   const stats = {
//     total: applications.length,
//     Applied: applications.filter((app) => app.status === "Applied").length,
//     Interview: applications.filter((app) => app.status === "Interview").length,
//     Offered: applications.filter((app) => app.status === "Offered").length,
//     Rejected: applications.filter((app) => app.status === "Rejected").length,
//   };

//   const clearFilters = () => {
//     setSearch("");
//     setStatusFilter("All");
//   };

//   // Loading state
//   if (loading) {
//     return (
//       <div className="flex min-h-[50vh] flex-col items-center justify-center">
//         <div className="h-10 w-10 animate-spin rounded-full border-4 border-indigo-100 border-t-indigo-600" />
//         <p className="mt-4 text-sm font-medium text-slate-500">
//           Loading your applications...
//         </p>
//       </div>
//     );
//   }

//   return (
//     <div className="mx-auto max-w-7xl space-y-7 pb-10">

//       {/* Page heading */}
//       <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
//         <div>
//           <p className="text-sm font-semibold text-indigo-600">
//             APPLICATION MANAGEMENT
//           </p>

//           <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
//             My Applications
//           </h2>

//           <p className="mt-2 text-sm text-slate-500">
//             Keep track of your job opportunities and application progress.
//           </p>
//         </div>

//         <button
//           onClick={() => navigate("/dashboard")}
//           className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-sm shadow-indigo-200 transition hover:-translate-y-0.5 hover:bg-indigo-700"
//         >
//           <span className="text-lg">+</span>
//           Add Application
//         </button>
//       </section>

//       {/* Success message */}
//       {message && (
//         <div
//           role="status"
//           className="flex items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700"
//         >
//           <span>✓</span>
//           {message}
//           <button
//             onClick={() => setMessage("")}
//             className="ml-auto rounded-lg px-2 py-1 hover:bg-emerald-100"
//             aria-label="Dismiss success message"
//           >
//             ✕
//           </button>
//         </div>
//       )}

//       {/* Error message */}
//       {error && !editingApplication && (
//         <div
//           role="alert"
//           className="flex items-center gap-3 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700"
//         >
//           <span>!</span>
//           {error}
//           <button
//             onClick={() => setError("")}
//             className="ml-auto rounded-lg px-2 py-1 hover:bg-rose-100"
//             aria-label="Dismiss error message"
//           >
//             ✕
//           </button>
//         </div>
//       )}

//       {/* Statistics */}
//       <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
//         <StatCard
//           label="Total Applications"
//           count={stats.total}
//           icon="📁"
//           color="bg-indigo-50 text-indigo-600"
//         />

//         <StatCard
//           label="Applied"
//           count={stats.Applied}
//           icon="📨"
//           color="bg-blue-50 text-blue-600"
//         />

//         <StatCard
//           label="Interviews"
//           count={stats.Interview}
//           icon="🎯"
//           color="bg-amber-50 text-amber-600"
//         />

//         <StatCard
//           label="Offers Received"
//           count={stats.Offered}
//           icon="🏆"
//           color="bg-emerald-50 text-emerald-600"
//         />
//       </section>

//       {/* Rejected summary */}
//       {stats.Rejected > 0 && (
//         <div className="flex items-center justify-between rounded-xl border border-rose-100 bg-rose-50/70 px-4 py-3">
//           <div className="flex items-center gap-3">
//             <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white">
//               ↘
//             </span>
//             <div>
//               <p className="text-sm font-semibold text-rose-800">
//                 Rejected Applications
//               </p>
//               <p className="text-xs text-rose-600">
//                 Applications that are no longer active.
//               </p>
//             </div>
//           </div>

//           <span className="text-xl font-bold text-rose-700">
//             {stats.Rejected}
//           </span>
//         </div>
//       )}

//       {/* Search and filters */}
//       <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
//         <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
//           <div className="relative flex-1">
//             <span className="absolute left-4 top-1/2 -translate-y-1/2 text-lg text-slate-400">
//               ⌕
//             </span>

//             <input
//               type="search"
//               aria-label="Search applications"
//               placeholder="Search company, job role or location..."
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//               className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/10"
//             />
//           </div>

//           <div className="flex flex-col gap-3 sm:flex-row">
//             <select
//               aria-label="Filter by application status"
//               value={statusFilter}
//               onChange={(e) => setStatusFilter(e.target.value)}
//               className="min-w-44 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/10"
//             >
//               <option value="All">All Statuses</option>
//               {statuses.map((status) => (
//                 <option key={status} value={status}>
//                   {status}
//                 </option>
//               ))}
//             </select>

//             {(search || statusFilter !== "All") && (
//               <button
//                 onClick={clearFilters}
//                 className="rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-600 transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700"
//               >
//                 Clear Filters
//               </button>
//             )}
//           </div>
//         </div>

//         <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-4 text-xs text-slate-500">
//           <p>
//             Showing{" "}
//             <span className="font-bold text-slate-800">
//               {filteredApplications.length}
//             </span>{" "}
//             of{" "}
//             <span className="font-bold text-slate-800">
//               {applications.length}
//             </span>{" "}
//             applications
//           </p>

//           <p>Click an application to view its details.</p>
//         </div>
//       </section>

//       {/* Applications table - desktop */}
//       <section className="hidden overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm md:block">
//         <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">
//           <div>
//             <h3 className="font-bold text-slate-900">
//               All Applications
//             </h3>
//             <p className="mt-1 text-xs text-slate-500">
//               Your complete job application history.
//             </p>
//           </div>

//           <span className="rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-600">
//             {filteredApplications.length} Records
//           </span>
//         </div>

//         <div className="overflow-x-auto">
//           <table className="w-full min-w-[950px] text-left text-sm">
//             <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
//               <tr>
//                 <th className="px-6 py-4 font-semibold">Company</th>
//                 <th className="px-6 py-4 font-semibold">Job Role</th>
//                 <th className="px-6 py-4 font-semibold">Location</th>
//                 <th className="px-6 py-4 font-semibold">Job Type</th>
//                 <th className="px-6 py-4 font-semibold">Applied Date</th>
//                 <th className="px-6 py-4 font-semibold">Status</th>
//                 <th className="px-6 py-4 text-right font-semibold">Actions</th>
//               </tr>
//             </thead>

//             <tbody className="divide-y divide-slate-100">
//               {filteredApplications.length === 0 ? (
//                 <tr>
//                   <td colSpan="7" className="px-6 py-16 text-center">
//                     <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-2xl">
//                       📂
//                     </div>

//                     <p className="mt-4 font-semibold text-slate-800">
//                       No applications found
//                     </p>

//                     <p className="mt-1 text-sm text-slate-500">
//                       Try another search or clear your filters.
//                     </p>

//                     {(search || statusFilter !== "All") && (
//                       <button
//                         onClick={clearFilters}
//                         className="mt-4 text-sm font-semibold text-indigo-600 hover:text-indigo-800"
//                       >
//                         Clear filters
//                       </button>
//                     )}
//                   </td>
//                 </tr>
//               ) : (
//                 filteredApplications.map((application) => (
//                   <tr
//                     key={application._id}
//                     onClick={() => handleViewDetails(application._id)}
//                     className="cursor-pointer transition-colors hover:bg-indigo-50/40"
//                   >
//                     <td className="px-6 py-4">
//                       <div className="flex items-center gap-3">
//                         <CompanyAvatar company={application.company} />
//                         <button
//                           onClick={() => handleViewDetails(application._id)}
//                           className="text-left font-semibold text-slate-800 transition hover:text-indigo-600"
//                         >
//                           {application.company}
//                         </button>
//                       </div>
//                     </td>

//                     <td className="px-6 py-4 text-slate-600">
//                       {application.role}
//                     </td>

//                     <td className="px-6 py-4 text-slate-500">
//                       {application.location || "Not specified"}
//                     </td>

//                     <td className="px-6 py-4 text-slate-500">
//                       {application.jobType || "Not specified"}
//                     </td>

//                     <td className="px-6 py-4 text-slate-500">
//                       {formatDate(application.appliedDate)}
//                     </td>

//                     <td className="px-6 py-4">
//                       <StatusBadge status={application.status} />
//                     </td>

//                     <td className="px-6 py-4">
//                       <div className="flex items-center justify-end gap-3">
//                         <button
//                           onClick={(e) => {
//                             e.stopPropagation();
//                             handleViewDetails(application._id);
//                           }}
//                           className="font-semibold text-indigo-600 transition hover:text-indigo-800"
//                         >
//                           View
//                         </button>

//                         <button
//                           onClick={(e) => {
//                             e.stopPropagation();
//                             handleEdit(application);
//                           }}
//                           className="font-semibold text-slate-600 transition hover:text-slate-900"
//                         >
//                           Edit
//                         </button>

//                         <button
//                           onClick={(e) => {
//                             e.stopPropagation();
//                             handleDelete(application._id, application.company);
//                           }}
//                           disabled={deletingId === application._id}
//                           className="font-semibold text-rose-600 transition hover:text-rose-800 disabled:opacity-50"
//                         >
//                           {deletingId === application._id
//                             ? "Deleting..."
//                             : "Delete"}
//                         </button>
//                       </div>
//                     </td>
//                   </tr>
//                 ))
//               )}
//             </tbody>
//           </table>
//         </div>
//       </section>

//       {/* Application cards - mobile */}
//       <section className="space-y-3 md:hidden">
//         <div className="flex items-center justify-between">
//           <h3 className="font-bold text-slate-900">Your Applications</h3>
//           <span className="text-xs text-slate-500">
//             {filteredApplications.length} Records
//           </span>
//         </div>

//         {filteredApplications.length === 0 ? (
//           <div className="rounded-2xl border border-slate-200 bg-white px-5 py-12 text-center shadow-sm">
//             <div className="text-3xl">📂</div>
//             <p className="mt-3 font-semibold text-slate-800">
//               No applications found
//             </p>
//             <p className="mt-1 text-sm text-slate-500">
//               Try changing your search or filter.
//             </p>
//             {(search || statusFilter !== "All") && (
//               <button
//                 onClick={clearFilters}
//                 className="mt-4 text-sm font-semibold text-indigo-600"
//               >
//                 Clear filters
//               </button>
//             )}
//           </div>
//         ) : (
//           filteredApplications.map((application) => (
//             <article
//               key={application._id}
//               className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-indigo-200 hover:shadow-md"
//             >
//               <button
//                 onClick={() => handleViewDetails(application._id)}
//                 className="w-full text-left"
//               >
//                 <div className="flex items-start gap-3">
//                   <CompanyAvatar company={application.company} />

//                   <div className="min-w-0 flex-1">
//                     <h4 className="break-words font-bold text-slate-900">
//                       {application.company}
//                     </h4>
//                     <p className="mt-1 text-sm text-slate-600">
//                       {application.role}
//                     </p>
//                     <p className="mt-1 text-xs text-slate-400">
//                       📍 {application.location || "Location not specified"}
//                     </p>
//                   </div>

//                   <span className="text-slate-400">↗</span>
//                 </div>
//               </button>

//               <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
//                 <StatusBadge status={application.status} />

//                 <span className="text-xs text-slate-500">
//                   {formatDate(application.appliedDate)}
//                 </span>
//               </div>

//               <div className="mt-4 flex gap-2">
//                 <button
//                   onClick={() => handleViewDetails(application._id)}
//                   className="flex-1 rounded-lg bg-indigo-50 px-3 py-2.5 text-xs font-semibold text-indigo-700 transition hover:bg-indigo-100"
//                 >
//                   View Details
//                 </button>

//                 <button
//                   onClick={() => handleEdit(application)}
//                   className="flex-1 rounded-lg border border-slate-200 px-3 py-2.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
//                 >
//                   Edit
//                 </button>

//                 <button
//                   onClick={() =>
//                     handleDelete(application._id, application.company)
//                   }
//                   disabled={deletingId === application._id}
//                   className="rounded-lg border border-rose-100 px-3 py-2.5 text-xs font-semibold text-rose-600 transition hover:bg-rose-50 disabled:opacity-50"
//                 >
//                   {deletingId === application._id ? "..." : "Delete"}
//                 </button>
//               </div>
//             </article>
//           ))
//         )}
//       </section>

//       {/* Edit application modal */}
//       {editingApplication && (
//         <div
//           className="fixed inset-0 z-[70] flex items-center justify-center overflow-y-auto bg-slate-950/60 p-4 backdrop-blur-sm"
//           onMouseDown={(e) => {
//             if (e.target === e.currentTarget) closeEditModal();
//           }}
//         >
//           <div className="my-auto max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl sm:p-8">
//             <div className="mb-7 flex items-start justify-between gap-4">
//               <div>
//                 <p className="text-xs font-bold uppercase tracking-wider text-indigo-600">
//                   Application Management
//                 </p>

//                 <h2 className="mt-2 text-2xl font-bold text-slate-900">
//                   Edit Application
//                 </h2>

//                 <p className="mt-1 text-sm text-slate-500">
//                   Update your job application information.
//                 </p>
//               </div>

//               <button
//                 type="button"
//                 onClick={closeEditModal}
//                 disabled={saving}
//                 aria-label="Close edit form"
//                 className="rounded-xl bg-slate-100 px-3 py-2 text-slate-500 transition hover:bg-slate-200 disabled:opacity-50"
//               >
//                 ✕
//               </button>
//             </div>

//             {error && (
//               <div
//                 role="alert"
//                 className="mb-5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700"
//               >
//                 {error}
//               </div>
//             )}

//             <form onSubmit={handleUpdate} className="space-y-5">
//               <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
//                 <div>
//                   <label
//                     htmlFor="company"
//                     className="text-sm font-semibold text-slate-700"
//                   >
//                     Company Name *
//                   </label>
//                   <input
//                     id="company"
//                     name="company"
//                     value={formData.company}
//                     onChange={handleChange}
//                     required
//                     className={inputClass}
//                     placeholder="Enter company name"
//                   />
//                 </div>

//                 <div>
//                   <label
//                     htmlFor="role"
//                     className="text-sm font-semibold text-slate-700"
//                   >
//                     Job Role *
//                   </label>
//                   <input
//                     id="role"
//                     name="role"
//                     value={formData.role}
//                     onChange={handleChange}
//                     required
//                     className={inputClass}
//                     placeholder="Enter job role"
//                   />
//                 </div>

//                 <div>
//                   <label
//                     htmlFor="location"
//                     className="text-sm font-semibold text-slate-700"
//                   >
//                     Location
//                   </label>
//                   <input
//                     id="location"
//                     name="location"
//                     value={formData.location}
//                     onChange={handleChange}
//                     className={inputClass}
//                     placeholder="e.g. Pune, Remote"
//                   />
//                 </div>

//                 <div>
//                   <label
//                     htmlFor="jobType"
//                     className="text-sm font-semibold text-slate-700"
//                   >
//                     Employment Type
//                   </label>
//                   <select
//                     id="jobType"
//                     name="jobType"
//                     value={formData.jobType}
//                     onChange={handleChange}
//                     className={inputClass}
//                   >
//                     {["Internship", "Full-time", "Part-time", "Contract"].map(
//                       (type) => (
//                         <option key={type} value={type}>
//                           {type}
//                         </option>
//                       )
//                     )}
//                   </select>
//                 </div>

//                 <div>
//                   <label
//                     htmlFor="status"
//                     className="text-sm font-semibold text-slate-700"
//                   >
//                     Application Status
//                   </label>
//                   <select
//                     id="status"
//                     name="status"
//                     value={formData.status}
//                     onChange={handleChange}
//                     className={inputClass}
//                   >
//                     {statuses.map((status) => (
//                       <option key={status} value={status}>
//                         {status}
//                       </option>
//                     ))}
//                   </select>
//                 </div>

//                 <div>
//                   <label
//                     htmlFor="appliedDate"
//                     className="text-sm font-semibold text-slate-700"
//                   >
//                     Applied Date
//                   </label>
//                   <input
//                     id="appliedDate"
//                     type="date"
//                     name="appliedDate"
//                     value={formData.appliedDate}
//                     onChange={handleChange}
//                     className={inputClass}
//                   />
//                 </div>

//                 <div className="sm:col-span-2">
//                   <label
//                     htmlFor="jobLink"
//                     className="text-sm font-semibold text-slate-700"
//                   >
//                     Job Posting URL
//                   </label>
//                   <input
//                     id="jobLink"
//                     type="url"
//                     name="jobLink"
//                     value={formData.jobLink}
//                     onChange={handleChange}
//                     className={inputClass}
//                     placeholder="https://company.com/careers/job"
//                   />
//                 </div>

//                 <div className="sm:col-span-2">
//                   <label
//                     htmlFor="notes"
//                     className="text-sm font-semibold text-slate-700"
//                   >
//                     Personal Notes
//                   </label>
//                   <textarea
//                     id="notes"
//                     name="notes"
//                     rows="4"
//                     value={formData.notes}
//                     onChange={handleChange}
//                     className={inputClass}
//                     placeholder="Add interview details, recruiter information, or follow-up notes..."
//                   />
//                 </div>
//               </div>

//               <div className="flex flex-col-reverse justify-end gap-3 border-t border-slate-100 pt-5 sm:flex-row">
//                 <button
//                   type="button"
//                   onClick={closeEditModal}
//                   disabled={saving}
//                   className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 disabled:opacity-50"
//                 >
//                   Cancel
//                 </button>

//                 <button
//                   type="submit"
//                   disabled={saving}
//                   className="rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
//                 >
//                   {saving ? "Saving Changes..." : "Save Changes"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// export default Applications;


import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  getApplications,
  updateApplication,
  deleteApplication,
} from "../services/applicationService";
import StatusCelebration from "../components/StatusCelebration";
import { getStatusCelebration } from "../utils/statusCelebration";

const initialForm = {
  company: "",
  role: "",
  location: "",
  jobType: "Full-time",
  status: "Applied",
  appliedDate: "",
  jobLink: "",
  notes: "",
};

const statuses = ["Applied", "Interview", "Offered", "Rejected"];

const statusStyles = {
  Applied: "bg-blue-50 text-blue-700 ring-blue-200",
  Interview: "bg-amber-50 text-amber-700 ring-amber-200",
  Offered: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  Rejected: "bg-rose-50 text-rose-700 ring-rose-200",
};

const inputClass =
  "mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10";

function StatusBadge({ status }) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold ring-1 ${
        statusStyles[status] ||
        "bg-slate-100 text-slate-600 ring-slate-200"
      }`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {status || "Unknown"}
    </span>
  );
}

function StatCard({ label, count, icon, color }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-md">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-slate-500">{label}</p>
          <p className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
            {count}
          </p>
        </div>

        <div
          className={`flex h-12 w-12 items-center justify-center rounded-2xl text-xl ${color}`}
        >
          {icon}
        </div>
      </div>
    </div>
  );
}

function CompanyAvatar({ company }) {
  return (
    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 text-base font-bold text-white shadow-sm">
      {company?.charAt(0).toUpperCase() || "C"}
    </div>
  );
}

function Applications() {
  const navigate = useNavigate();

  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  // Celebration popup state
  const [celebration, setCelebration] = useState(null);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const [editingApplication, setEditingApplication] = useState(null);
  const [formData, setFormData] = useState(initialForm);

  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  // Fetch applications
  const fetchApplications = async () => {
    try {
      setError("");

      const response = await getApplications();
      setApplications(Array.isArray(response.data) ? response.data : []);
    } catch (err) {
      console.error(err);
      setError(
        err.response?.data?.message || "Unable to load applications."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  // Navigate to application details
  const handleViewDetails = (id) => {
    navigate(`/dashboard/applications/${id}`);
  };

  // Format date safely
  const formatDate = (date) => {
    if (!date) return "Not specified";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) return "Not specified";

    return parsedDate.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  // Open edit modal
  const handleEdit = (application) => {
    setEditingApplication(application);

    setFormData({
      company: application.company || "",
      role: application.role || "",
      location: application.location || "",
      jobType: application.jobType || "Full-time",
      status: application.status || "Applied",
      appliedDate: application.appliedDate
        ? new Date(application.appliedDate).toISOString().split("T")[0]
        : "",
      jobLink: application.jobLink || "",
      notes: application.notes || "",
    });

    setMessage("");
    setError("");
  };

  // Close edit modal
  const closeEditModal = () => {
    if (saving) return;

    setEditingApplication(null);
    setFormData(initialForm);
    setError("");
  };

  // Handle form changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // Update application
  const handleUpdate = async (e) => {
    e.preventDefault();

    if (!formData.company.trim() || !formData.role.trim()) {
      setError("Company name and job role are required.");
      return;
    }

    try {
      setSaving(true);
      setError("");
      setMessage("");

      const response = await updateApplication(editingApplication._id, {
        ...formData,
        company: formData.company.trim(),
        role: formData.role.trim(),
      });

      setEditingApplication(null);
      setFormData(initialForm);
      setMessage("Application updated successfully!");

      // Show celebration after successful status change
      setCelebration(
        getStatusCelebration(editingApplication.status, response)
      );

      await fetchApplications();
    } catch (err) {
      console.error(err);
      setError(
        err.response?.data?.message || "Unable to update application."
      );
    } finally {
      setSaving(false);
    }
  };

  // Delete application
  const handleDelete = async (id, company) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete the application at ${company}? This action cannot be undone.`
    );

    if (!confirmed) return;

    try {
      setDeletingId(id);
      setError("");
      setMessage("");

      await deleteApplication(id);

      setApplications((previous) =>
        previous.filter((application) => application._id !== id)
      );

      setMessage("Application deleted successfully!");
    } catch (err) {
      console.error(err);
      setError("Unable to delete application. Please try again.");
    } finally {
      setDeletingId(null);
    }
  };

  // Search and filter
  const filteredApplications = applications.filter((application) => {
    const searchText = search.trim().toLowerCase();

    const matchesSearch =
      (application.company || "").toLowerCase().includes(searchText) ||
      (application.role || "").toLowerCase().includes(searchText) ||
      (application.location || "").toLowerCase().includes(searchText);

    const matchesStatus =
      statusFilter === "All" || application.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  // Dashboard statistics
  const stats = {
    total: applications.length,
    Applied: applications.filter((app) => app.status === "Applied").length,
    Interview: applications.filter((app) => app.status === "Interview").length,
    Offered: applications.filter((app) => app.status === "Offered").length,
    Rejected: applications.filter((app) => app.status === "Rejected").length,
  };

  const clearFilters = () => {
    setSearch("");
    setStatusFilter("All");
  };

  // Loading state
  if (loading) {
    return (
      <div className="flex min-h-[50vh] flex-col items-center justify-center">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-indigo-100 border-t-indigo-600" />
        <p className="mt-4 text-sm font-medium text-slate-500">
          Loading your applications...
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl space-y-7 pb-10">
      {/* Celebration popup */}
      {celebration && (
        <StatusCelebration
          celebration={celebration}
          onClose={() => setCelebration(null)}
        />
      )}

      {/* Page heading */}
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-semibold text-indigo-600">
            APPLICATION MANAGEMENT
          </p>

          <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            My Applications
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            Keep track of your job opportunities and application progress.
          </p>
        </div>

        <button
          onClick={() => navigate("/dashboard")}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-sm shadow-indigo-200 transition hover:-translate-y-0.5 hover:bg-indigo-700"
        >
          <span className="text-lg">+</span>
          Add Application
        </button>
      </section>

      {/* Success message */}
      {message && (
        <div
          role="status"
          className="flex items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700"
        >
          <span>✓</span>
          {message}
          <button
            onClick={() => setMessage("")}
            className="ml-auto rounded-lg px-2 py-1 hover:bg-emerald-100"
            aria-label="Dismiss success message"
          >
            ✕
          </button>
        </div>
      )}

      {/* Error message */}
      {error && !editingApplication && (
        <div
          role="alert"
          className="flex items-center gap-3 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700"
        >
          <span>!</span>
          {error}
          <button
            onClick={() => setError("")}
            className="ml-auto rounded-lg px-2 py-1 hover:bg-rose-100"
            aria-label="Dismiss error message"
          >
            ✕
          </button>
        </div>
      )}

      {/* Statistics */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Total Applications"
          count={stats.total}
          icon="📁"
          color="bg-indigo-50 text-indigo-600"
        />

        <StatCard
          label="Applied"
          count={stats.Applied}
          icon="📨"
          color="bg-blue-50 text-blue-600"
        />

        <StatCard
          label="Interviews"
          count={stats.Interview}
          icon="🎯"
          color="bg-amber-50 text-amber-600"
        />

        <StatCard
          label="Offers Received"
          count={stats.Offered}
          icon="🏆"
          color="bg-emerald-50 text-emerald-600"
        />
      </section>

      {/* Rejected summary */}
      {stats.Rejected > 0 && (
        <div className="flex items-center justify-between rounded-xl border border-rose-100 bg-rose-50/70 px-4 py-3">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white">
              ↘
            </span>
            <div>
              <p className="text-sm font-semibold text-rose-800">
                Rejected Applications
              </p>
              <p className="text-xs text-rose-600">
                Applications that are no longer active.
              </p>
            </div>
          </div>

          <span className="text-xl font-bold text-rose-700">
            {stats.Rejected}
          </span>
        </div>
      )}

      {/* Search and filters */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
          <div className="relative flex-1">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-lg text-slate-400">
              ⌕
            </span>

            <input
              type="search"
              aria-label="Search applications"
              placeholder="Search company, job role or location..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/10"
            />
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <select
              aria-label="Filter by application status"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="min-w-44 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/10"
            >
              <option value="All">All Statuses</option>
              {statuses.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>

            {(search || statusFilter !== "All") && (
              <button
                onClick={clearFilters}
                className="rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-600 transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700"
              >
                Clear Filters
              </button>
            )}
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-4 text-xs text-slate-500">
          <p>
            Showing{" "}
            <span className="font-bold text-slate-800">
              {filteredApplications.length}
            </span>{" "}
            of{" "}
            <span className="font-bold text-slate-800">
              {applications.length}
            </span>{" "}
            applications
          </p>

          <p>Click an application to view its details.</p>
        </div>
      </section>

      {/* Applications table - desktop */}
      <section className="hidden overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm md:block">
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">
          <div>
            <h3 className="font-bold text-slate-900">
              All Applications
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              Your complete job application history.
            </p>
          </div>

          <span className="rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-600">
            {filteredApplications.length} Records
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[950px] text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
              <tr>
                <th className="px-6 py-4 font-semibold">Company</th>
                <th className="px-6 py-4 font-semibold">Job Role</th>
                <th className="px-6 py-4 font-semibold">Location</th>
                <th className="px-6 py-4 font-semibold">Job Type</th>
                <th className="px-6 py-4 font-semibold">Applied Date</th>
                <th className="px-6 py-4 font-semibold">Status</th>
                <th className="px-6 py-4 text-right font-semibold">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {filteredApplications.length === 0 ? (
                <tr>
                  <td colSpan="7" className="px-6 py-16 text-center">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-2xl">
                      📂
                    </div>

                    <p className="mt-4 font-semibold text-slate-800">
                      No applications found
                    </p>

                    <p className="mt-1 text-sm text-slate-500">
                      Try another search or clear your filters.
                    </p>

                    {(search || statusFilter !== "All") && (
                      <button
                        onClick={clearFilters}
                        className="mt-4 text-sm font-semibold text-indigo-600 hover:text-indigo-800"
                      >
                        Clear filters
                      </button>
                    )}
                  </td>
                </tr>
              ) : (
                filteredApplications.map((application) => (
                  <tr
                    key={application._id}
                    onClick={() => handleViewDetails(application._id)}
                    className="cursor-pointer transition-colors hover:bg-indigo-50/40"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <CompanyAvatar company={application.company} />
                        <button
                          onClick={() => handleViewDetails(application._id)}
                          className="text-left font-semibold text-slate-800 transition hover:text-indigo-600"
                        >
                          {application.company}
                        </button>
                      </div>
                    </td>

                    <td className="px-6 py-4 text-slate-600">
                      {application.role}
                    </td>

                    <td className="px-6 py-4 text-slate-500">
                      {application.location || "Not specified"}
                    </td>

                    <td className="px-6 py-4 text-slate-500">
                      {application.jobType || "Not specified"}
                    </td>

                    <td className="px-6 py-4 text-slate-500">
                      {formatDate(application.appliedDate)}
                    </td>

                    <td className="px-6 py-4">
                      <StatusBadge status={application.status} />
                    </td>

                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-3">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleViewDetails(application._id);
                          }}
                          className="font-semibold text-indigo-600 transition hover:text-indigo-800"
                        >
                          View
                        </button>

                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleEdit(application);
                          }}
                          className="font-semibold text-slate-600 transition hover:text-slate-900"
                        >
                          Edit
                        </button>

                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDelete(application._id, application.company);
                          }}
                          disabled={deletingId === application._id}
                          className="font-semibold text-rose-600 transition hover:text-rose-800 disabled:opacity-50"
                        >
                          {deletingId === application._id
                            ? "Deleting..."
                            : "Delete"}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* Application cards - mobile */}
      <section className="space-y-3 md:hidden">
        <div className="flex items-center justify-between">
          <h3 className="font-bold text-slate-900">Your Applications</h3>
          <span className="text-xs text-slate-500">
            {filteredApplications.length} Records
          </span>
        </div>

        {filteredApplications.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white px-5 py-12 text-center shadow-sm">
            <div className="text-3xl">📂</div>
            <p className="mt-3 font-semibold text-slate-800">
              No applications found
            </p>
            <p className="mt-1 text-sm text-slate-500">
              Try changing your search or filter.
            </p>
            {(search || statusFilter !== "All") && (
              <button
                onClick={clearFilters}
                className="mt-4 text-sm font-semibold text-indigo-600"
              >
                Clear filters
              </button>
            )}
          </div>
        ) : (
          filteredApplications.map((application) => (
            <article
              key={application._id}
              className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-indigo-200 hover:shadow-md"
            >
              <button
                onClick={() => handleViewDetails(application._id)}
                className="w-full text-left"
              >
                <div className="flex items-start gap-3">
                  <CompanyAvatar company={application.company} />

                  <div className="min-w-0 flex-1">
                    <h4 className="break-words font-bold text-slate-900">
                      {application.company}
                    </h4>
                    <p className="mt-1 text-sm text-slate-600">
                      {application.role}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      📍 {application.location || "Location not specified"}
                    </p>
                  </div>

                  <span className="text-slate-400">↗</span>
                </div>
              </button>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                <StatusBadge status={application.status} />

                <span className="text-xs text-slate-500">
                  {formatDate(application.appliedDate)}
                </span>
              </div>

              <div className="mt-4 flex gap-2">
                <button
                  onClick={() => handleViewDetails(application._id)}
                  className="flex-1 rounded-lg bg-indigo-50 px-3 py-2.5 text-xs font-semibold text-indigo-700 transition hover:bg-indigo-100"
                >
                  View Details
                </button>

                <button
                  onClick={() => handleEdit(application)}
                  className="flex-1 rounded-lg border border-slate-200 px-3 py-2.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
                >
                  Edit
                </button>

                <button
                  onClick={() =>
                    handleDelete(application._id, application.company)
                  }
                  disabled={deletingId === application._id}
                  className="rounded-lg border border-rose-100 px-3 py-2.5 text-xs font-semibold text-rose-600 transition hover:bg-rose-50 disabled:opacity-50"
                >
                  {deletingId === application._id ? "..." : "Delete"}
                </button>
              </div>
            </article>
          ))
        )}
      </section>

      {/* Edit application modal */}
      {editingApplication && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center overflow-y-auto bg-slate-950/60 p-4 backdrop-blur-sm"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) closeEditModal();
          }}
        >
          <div className="my-auto max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl sm:p-8">
            <div className="mb-7 flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-indigo-600">
                  Application Management
                </p>

                <h2 className="mt-2 text-2xl font-bold text-slate-900">
                  Edit Application
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Update your job application information.
                </p>
              </div>

              <button
                type="button"
                onClick={closeEditModal}
                disabled={saving}
                aria-label="Close edit form"
                className="rounded-xl bg-slate-100 px-3 py-2 text-slate-500 transition hover:bg-slate-200 disabled:opacity-50"
              >
                ✕
              </button>
            </div>

            {error && (
              <div
                role="alert"
                className="mb-5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700"
              >
                {error}
              </div>
            )}

            <form onSubmit={handleUpdate} className="space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="company"
                    className="text-sm font-semibold text-slate-700"
                  >
                    Company Name *
                  </label>
                  <input
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    required
                    className={inputClass}
                    placeholder="Enter company name"
                  />
                </div>

                <div>
                  <label
                    htmlFor="role"
                    className="text-sm font-semibold text-slate-700"
                  >
                    Job Role *
                  </label>
                  <input
                    id="role"
                    name="role"
                    value={formData.role}
                    onChange={handleChange}
                    required
                    className={inputClass}
                    placeholder="Enter job role"
                  />
                </div>

                <div>
                  <label
                    htmlFor="location"
                    className="text-sm font-semibold text-slate-700"
                  >
                    Location
                  </label>
                  <input
                    id="location"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    className={inputClass}
                    placeholder="e.g. Pune, Remote"
                  />
                </div>

                <div>
                  <label
                    htmlFor="jobType"
                    className="text-sm font-semibold text-slate-700"
                  >
                    Employment Type
                  </label>
                  <select
                    id="jobType"
                    name="jobType"
                    value={formData.jobType}
                    onChange={handleChange}
                    className={inputClass}
                  >
                    {["Internship", "Full-time", "Part-time", "Contract"].map(
                      (type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      )
                    )}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="status"
                    className="text-sm font-semibold text-slate-700"
                  >
                    Application Status
                  </label>
                  <select
                    id="status"
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                    className={inputClass}
                  >
                    {statuses.map((status) => (
                      <option key={status} value={status}>
                        {status}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="appliedDate"
                    className="text-sm font-semibold text-slate-700"
                  >
                    Applied Date
                  </label>
                  <input
                    id="appliedDate"
                    type="date"
                    name="appliedDate"
                    value={formData.appliedDate}
                    onChange={handleChange}
                    className={inputClass}
                  />
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="jobLink"
                    className="text-sm font-semibold text-slate-700"
                  >
                    Job Posting URL
                  </label>
                  <input
                    id="jobLink"
                    type="url"
                    name="jobLink"
                    value={formData.jobLink}
                    onChange={handleChange}
                    className={inputClass}
                    placeholder="https://company.com/careers/job"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="notes"
                    className="text-sm font-semibold text-slate-700"
                  >
                    Personal Notes
                  </label>
                  <textarea
                    id="notes"
                    name="notes"
                    rows="4"
                    value={formData.notes}
                    onChange={handleChange}
                    className={inputClass}
                    placeholder="Add interview details, recruiter information, or follow-up notes..."
                  />
                </div>
              </div>

              <div className="flex flex-col-reverse justify-end gap-3 border-t border-slate-100 pt-5 sm:flex-row">
                <button
                  type="button"
                  onClick={closeEditModal}
                  disabled={saving}
                  className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 disabled:opacity-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  className="rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {saving ? "Saving Changes..." : "Save Changes"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Applications;