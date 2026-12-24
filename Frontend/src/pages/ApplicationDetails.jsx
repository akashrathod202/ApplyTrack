 

// import { useCallback, useEffect, useState } from "react";
// import { useNavigate, useParams } from "react-router-dom";

// import {
//   getApplications,
//   updateApplication,
//   deleteApplication,
// } from "../services/applicationService";

// import StatusCelebration from "../components/StatusCelebration";
// import { getStatusCelebration } from "../utils/statusCelebration";

// // Constants

// const LIST_PATH = "/dashboard/applications";

// const AVATAR_COLORS = [
//   "bg-indigo-100 text-indigo-700",
//   "bg-sky-100 text-sky-700",
//   "bg-emerald-100 text-emerald-700",
//   "bg-amber-100 text-amber-700",
//   "bg-rose-100 text-rose-700",
//   "bg-violet-100 text-violet-700",
//   "bg-teal-100 text-teal-700",
// ];

// const SIZES = {
//   sm: "h-10 w-10 rounded-xl text-sm",
//   md: "h-14 w-14 rounded-2xl text-base",
//   lg: "h-20 w-20 rounded-2xl text-2xl",
// };

// const STATUSES = ["Applied","Assessment", "Interview", "Offered", "Rejected"];
// const PROGRESS_STEPS = ["Applied", "Assessment", "Interview", "Offered"];
// const JOB_TYPES = ["Internship", "Full-time", "Part-time", "Contract"];

// const STATUS_STYLES = {
//   Applied: "bg-blue-50 text-blue-700 ring-blue-200",
//   Interview: "bg-amber-50 text-amber-700 ring-amber-200",
//   Offered: "bg-emerald-50 text-emerald-700 ring-emerald-200",
//   Rejected: "bg-rose-50 text-rose-700 ring-rose-200",
// };

// const STATUS_DOTS = {
//   Applied: "bg-blue-500",
//   Assessment:"bg-orange-500",
//   Interview: "bg-amber-500",
//   Offered: "bg-emerald-500",
//   Rejected: "bg-rose-500",
// };

// const inputClass =
//   "mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-800 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100";

// const labelClass = "text-sm font-medium text-slate-700";

// // Helper functions

// const getInitials = (name = "") =>
//   name
//     .trim()
//     .split(/\s+/)
//     .slice(0, 2)
//     .map((word) => word[0]?.toUpperCase())
//     .join("") || "?";

// const hashString = (value = "") =>
//   [...value].reduce((total, char) => total + char.charCodeAt(0), 0);

// const getCompanyDomain = (website, company = "") => {
//   if (website?.trim()) {
//     try {
//       const url = new URL(
//         website.startsWith("http") ? website : `https://${website}`
//       );

//       return url.hostname.replace(/^www\./, "");
//     } catch {
//       // Fall through to company-name fallback.
//     }
//   }

//   const cleaned = company
//     .toLowerCase()
//     .replace(
//       /\b(pvt|private|ltd|limited|inc|llc|llp|corp|corporation|technologies|technology|solutions|labs|software|systems|india)\b/g,
//       ""
//     )
//     .replace(/[^a-z0-9]/g, "");

//   return cleaned ? `${cleaned}.com` : "";
// };

// const formatDate = (value) => {
//   if (!value) return "Not available";

//   const date = new Date(value);

//   if (Number.isNaN(date.getTime())) return "Not available";

//   return date.toLocaleDateString("en-IN", {
//     day: "numeric",
//     month: "long",
//     year: "numeric",
//   });
// };

// const toInputDate = (value) => {
//   if (!value) return "";

//   const date = new Date(value);

//   return Number.isNaN(date.getTime())
//     ? ""
//     : date.toISOString().split("T")[0];
// };

// const daysAgo = (value) => {
//   if (!value) return "Not available";

//   const date = new Date(value);
//   if (Number.isNaN(date.getTime())) return "Not available";

//   const days = Math.floor((Date.now() - date.getTime()) / 86400000);

//   if (days <= 0) return "Today";
//   if (days === 1) return "1 day ago";

//   return `${days} days ago`;
// };

// const normalizeApplication = (application) => ({
//   company: application.company || "",
//   companyWebsite: application.companyWebsite || "",
//   role: application.role || "",
//   location: application.location || "",
//   jobType: application.jobType || "Full-time",
//   status: application.status || "Applied",
//   appliedDate: toInputDate(application.appliedDate),
//   jobLink: application.jobLink || "",
//   notes: application.notes || "",
// });

// // Company Logo

// function CompanyLogo({ company, website, size = "md" }) {
//   const [failed, setFailed] = useState(false);
//   const domain = getCompanyDomain(website, company);

//   useEffect(() => {
//     setFailed(false);
//   }, [domain]);

//   const base = `${SIZES[size] || SIZES.md} shrink-0 overflow-hidden`;

//   if (!domain || failed) {
//     return (
//       <div
//         className={`${base} flex items-center justify-center font-bold ${
//           AVATAR_COLORS[hashString(company) % AVATAR_COLORS.length]
//         }`}
//         aria-hidden="true"
//       >
//         {getInitials(company)}
//       </div>
//     );
//   }

//   return (
//     <div
//       className={`${base} flex items-center justify-center border border-slate-200 bg-white p-2.5`}
//     >
//       <img
//         src={`https://www.google.com/s2/favicons?domain=${domain}&sz=128`}
//         alt={`${company} logo`}
//         loading="lazy"
//         className="h-full w-full object-contain"
//         onError={() => setFailed(true)}
//         onLoad={(e) => {
//           if (e.currentTarget.naturalWidth < 32) setFailed(true);
//         }}
//       />
//     </div>
//   );
// }

// // Small components

// function StatusBadge({ status }) {
//   return (
//     <span
//       className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm font-medium ring-1 ring-inset ${
//         STATUS_STYLES[status] ||
//         "bg-slate-100 text-slate-600 ring-slate-200"
//       }`}
//     >
//       <span
//         className={`h-2 w-2 rounded-full ${
//           STATUS_DOTS[status] || "bg-slate-400"
//         }`}
//       />
//       {status}
//     </span>
//   );
// }

// function Card({ title, description, children, className = "" }) {
//   return (
//     <section
//       className={`rounded-2xl border border-slate-200 bg-white p-6 shadow-sm ${className}`}
//     >
//       {title && (
//         <div className="mb-5">
//           <h2 className="text-base font-semibold text-slate-900">
//             {title}
//           </h2>

//           {description && (
//             <p className="mt-0.5 text-sm text-slate-500">
//               {description}
//             </p>
//           )}
//         </div>
//       )}

//       {children}
//     </section>
//   );
// }

// function DetailRow({ label, children }) {
//   return (
//     <div className="flex items-start justify-between gap-4 py-3">
//       <dt className="text-sm text-slate-500">{label}</dt>

//       <dd className="text-right text-sm font-medium text-slate-900">
//         {children}
//       </dd>
//     </div>
//   );
// }

// function Alert({ type, children, onClose }) {
//   const styles =
//     type === "success"
//       ? "border-emerald-200 bg-emerald-50 text-emerald-700"
//       : "border-rose-200 bg-rose-50 text-rose-700";

//   return (
//     <div
//       role={type === "error" ? "alert" : "status"}
//       className={`flex items-start justify-between gap-3 rounded-xl border px-4 py-3 text-sm ${styles}`}
//     >
//       <span>{children}</span>

//       <button
//         type="button"
//         onClick={onClose}
//         className="font-semibold opacity-70 hover:opacity-100"
//         aria-label="Dismiss message"
//       >
//         ✕
//       </button>
//     </div>
//   );
// }

// function ProgressTracker({ status }) {
//   if (status === "Rejected") {
//     return (
//       <div className="rounded-xl border border-rose-200 bg-rose-50 p-4">
//         <p className="text-sm font-semibold text-rose-700">
//           This application was rejected
//         </p>

//         <p className="mt-1 text-sm text-rose-600">
//           It is no longer active. Change the status above if that is a mistake.
//         </p>
//       </div>
//     );
//   }

//   const currentIndex = PROGRESS_STEPS.indexOf(status);

//   return (
//     <ol className="flex items-start" aria-label="Application progress">
//       {PROGRESS_STEPS.map((step, index) => {
//         const reached = index <= currentIndex;
//         const current = index === currentIndex;

//         return (
//           <li
//             key={step}
//             aria-current={current ? "step" : undefined}
//             className="relative flex flex-1 flex-col items-center"
//           >
//             {index !== 0 && (
//               <span
//                 className={`absolute right-1/2 top-[17px] h-0.5 w-full ${
//                   reached ? "bg-indigo-600" : "bg-slate-200"
//                 }`}
//               />
//             )}

//             <span
//               className={`relative z-10 flex h-9 w-9 items-center justify-center rounded-full text-sm font-semibold ${
//                 reached
//                   ? "bg-indigo-600 text-white"
//                   : "border border-slate-200 bg-white text-slate-400"
//               } ${current ? "ring-4 ring-indigo-100" : ""}`}
//             >
//               {reached && !current ? "✓" : index + 1}
//             </span>

//             <span
//               className={`mt-3 text-sm ${
//                 reached
//                   ? "font-semibold text-slate-900"
//                   : "text-slate-400"
//               }`}
//             >
//               {step}
//             </span>
//           </li>
//         );
//       })}
//     </ol>
//   );
// }

// // Application details page

// function ApplicationDetails() {
//   const { id } = useParams();
//   const navigate = useNavigate();

//   const [application, setApplication] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");
//   const [message, setMessage] = useState("");

//   // NEW: Celebration popup state
//   const [celebration, setCelebration] = useState(null);

//   const [editing, setEditing] = useState(false);
//   const [formData, setFormData] = useState(normalizeApplication({}));
//   const [formError, setFormError] = useState("");
//   const [saving, setSaving] = useState(false);
//   const [statusUpdating, setStatusUpdating] = useState(false);
//   const [deleting, setDeleting] = useState(false);

//   // Load application

//   const fetchApplication = useCallback(
//     async ({ silent = false } = {}) => {
//       try {
//         if (!silent) setLoading(true);

//         setError("");

//         const response = await getApplications();

//         const applications = Array.isArray(response)
//           ? response
//           : Array.isArray(response.data)
//             ? response.data
//             : [];

//         const found = applications.find((item) => item._id === id);

//         if (!found) {
//           setApplication(null);
//           setError("Application not found.");
//           return;
//         }

//         setApplication(found);
//       } catch (err) {
//         console.error(err);

//         setError(
//           err.response?.data?.message ||
//             "Unable to load application details."
//         );
//       } finally {
//         setLoading(false);
//       }
//     },
//     [id]
//   );

//   useEffect(() => {
//     fetchApplication();
//   }, [fetchApplication]);

//   // Success message timeout

//   useEffect(() => {
//     if (!message) return undefined;

//     const timer = setTimeout(() => setMessage(""), 4000);

//     return () => clearTimeout(timer);
//   }, [message]);

//   // Edit modal helpers

//   const closeModal = useCallback(() => {
//     setEditing(false);
//     setFormError("");
//   }, []);

//   useEffect(() => {
//     if (!editing) return undefined;

//     const onKeyDown = (e) => {
//       if (e.key === "Escape" && !saving) {
//         closeModal();
//       }
//     };

//     const previousOverflow = document.body.style.overflow;

//     document.body.style.overflow = "hidden";
//     window.addEventListener("keydown", onKeyDown);

//     return () => {
//       document.body.style.overflow = previousOverflow;
//       window.removeEventListener("keydown", onKeyDown);
//     };
//   }, [editing, saving, closeModal]);

//   // Open edit modal

//   const openEdit = () => {
//     setFormData(normalizeApplication(application));
//     setFormError("");
//     setMessage("");
//     setEditing(true);
//   };

//   // Handle form changes

//   const handleChange = (e) => {
//     const { name, value } = e.target;

//     setFormData((previous) => ({
//       ...previous,
//       [name]: value,
//     }));
//   };

//   // Update application using edit form

//   const handleUpdate = async (e) => {
//     e.preventDefault();

//     if (!formData.company.trim() || !formData.role.trim()) {
//       setFormError("Company name and job role are required.");
//       return;
//     }

//     try {
//       setSaving(true);
//       setFormError("");

//       // NEW: Store status before updating
//       const previousStatus = application.status;

//       const response = await updateApplication(id, {
//         ...formData,
//         company: formData.company.trim(),
//         companyWebsite: formData.companyWebsite.trim(),
//         role: formData.role.trim(),
//       });

//       closeModal();

//       setMessage("Application updated.");

//       // NEW: Trigger celebration popup
//       setCelebration(
//         getStatusCelebration(previousStatus, response)
//       );

//       await fetchApplication({ silent: true });
//     } catch (err) {
//       console.error(err);

//       setFormError(
//         err.response?.data?.message ||
//           "Unable to update application."
//       );
//     } finally {
//       setSaving(false);
//     }
//   };

//   // Update application using quick status dropdown

//   const handleStatusChange = async (e) => {
//     const status = e.target.value;

//     if (status === application.status) return;

//     try {
//       setStatusUpdating(true);
//       setError("");

//       // NEW: Store status before updating
//       const previousStatus = application.status;

//       const response = await updateApplication(id, {
//         ...normalizeApplication(application),
//         status,
//       });

//       setMessage(`Status changed to ${status}.`);

//       // NEW: Trigger celebration popup
//       setCelebration(
//         getStatusCelebration(previousStatus, response)
//       );

//       await fetchApplication({ silent: true });
//     } catch (err) {
//       console.error(err);

//       setError(
//         err.response?.data?.message ||
//           "Unable to update status."
//       );
//     } finally {
//       setStatusUpdating(false);
//     }
//   };

//   // Delete application

//   const handleDelete = async () => {
//     const confirmed = window.confirm(
//       `Delete your application to ${application.company}? This can't be undone.`
//     );

//     if (!confirmed) return;

//     try {
//       setDeleting(true);
//       setError("");

//       await deleteApplication(id);

//       navigate(LIST_PATH, { replace: true });
//     } catch (err) {
//       console.error(err);

//       setError(
//         err.response?.data?.message ||
//           "Unable to delete application."
//       );

//       setDeleting(false);
//     }
//   };

//   // Loading state

//   if (loading) {
//     return (
//       <div
//         className="space-y-6"
//         aria-busy="true"
//         aria-label="Loading"
//       >
//         <div className="h-5 w-40 animate-pulse rounded bg-slate-200" />

//         <div className="h-44 animate-pulse rounded-2xl border border-slate-200 bg-white" />

//         <div className="grid gap-6 lg:grid-cols-3">
//           <div className="h-64 animate-pulse rounded-2xl border border-slate-200 bg-white lg:col-span-2" />

//           <div className="h-64 animate-pulse rounded-2xl border border-slate-200 bg-white" />
//         </div>
//       </div>
//     );
//   }

//   // Not found state

//   if (!application) {
//     return (
//       <div className="rounded-2xl border border-slate-200 bg-white px-6 py-16 text-center">
//         <h1 className="text-xl font-semibold text-slate-900">
//           Application not found
//         </h1>

//         <p className="mt-2 text-sm text-slate-500">
//           {error || "This application may have been deleted."}
//         </p>

//         <button
//           type="button"
//           onClick={() => navigate(LIST_PATH)}
//           className="mt-6 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
//         >
//           Back to applications
//         </button>
//       </div>
//     );
//   }

//   const domain = getCompanyDomain(
//     application.companyWebsite,
//     application.company
//   );

//   const websiteHref = application.companyWebsite
//     ? application.companyWebsite.startsWith("http")
//       ? application.companyWebsite
//       : `https://${application.companyWebsite}`
//     : "";

//   return (
//     <div className="space-y-6">

//       {/* NEW: Celebration popup */}

//       {celebration && (
//         <StatusCelebration
//           celebration={celebration}
//           onClose={() => setCelebration(null)}
//         />
//       )}

//       {/* Back link */}

//       <button
//         type="button"
//         onClick={() => navigate(LIST_PATH)}
//         className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-indigo-600"
//       >
//         <span aria-hidden="true">←</span>
//         Back to applications
//       </button>

//       {message && (
//         <Alert type="success" onClose={() => setMessage("")}>
//           {message}
//         </Alert>
//       )}

//       {error && (
//         <Alert type="error" onClose={() => setError("")}>
//           {error}
//         </Alert>
//       )}

//       {/* Header */}

//       <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
//         <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
//           <div className="flex items-start gap-5">
//             <CompanyLogo
//               size="lg"
//               company={application.company}
//               website={application.companyWebsite}
//             />

//             <div className="min-w-0">
//               <h1 className="text-2xl font-bold tracking-tight text-slate-900">
//                 {application.role}
//               </h1>

//               <p className="mt-1 text-base text-slate-600">
//                 {application.company}
//                 {application.location
//                   ? ` · ${application.location}`
//                   : ""}
//               </p>

//               <div className="mt-3 flex flex-wrap items-center gap-2">
//                 <StatusBadge status={application.status} />

//                 <span className="rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-600">
//                   {application.jobType}
//                 </span>
//               </div>
//             </div>
//           </div>

//           <div className="flex flex-wrap items-end gap-3">
//             <div>
//               <label
//                 htmlFor="quick-status"
//                 className="block text-xs font-medium text-slate-500"
//               >
//                 Update status
//               </label>

//               <select
//                 id="quick-status"
//                 value={application.status}
//                 onChange={handleStatusChange}
//                 disabled={statusUpdating}
//                 className="mt-1 rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm font-medium text-slate-800 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 disabled:opacity-60"
//               >
//                 {STATUSES.map((status) => (
//                   <option key={status} value={status}>
//                     {status}
//                   </option>
//                 ))}
//               </select>
//             </div>

//             <button
//               type="button"
//               onClick={openEdit}
//               className="rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
//             >
//               Edit application
//             </button>
//           </div>
//         </div>

//         <dl className="mt-8 grid grid-cols-1 gap-6 border-t border-slate-100 pt-6 sm:grid-cols-3">
//           <div>
//             <dt className="text-sm text-slate-500">Applied on</dt>

//             <dd className="mt-1 text-base font-semibold text-slate-900">
//               {formatDate(application.appliedDate)}
//             </dd>
//           </div>

//           <div>
//             <dt className="text-sm text-slate-500">
//               Time since applying
//             </dt>

//             <dd className="mt-1 text-base font-semibold text-slate-900">
//               {daysAgo(application.appliedDate)}
//             </dd>
//           </div>

//           <div>
//             <dt className="text-sm text-slate-500">Last updated</dt>

//             <dd className="mt-1 text-base font-semibold text-slate-900">
//               {formatDate(application.updatedAt)}
//             </dd>
//           </div>
//         </dl>
//       </section>

//       <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">

//         {/* Main column */}

//         <div className="space-y-6 lg:col-span-2">
//           <Card
//             title="Application progress"
//             description="Where this application stands right now."
//           >
//             <ProgressTracker status={application.status} />
//           </Card>

//           <Card
//             title="Notes"
//             description="Your private notes for this role."
//           >
//             <p className="whitespace-pre-wrap text-base leading-7 text-slate-700">
//               {application.notes || "No notes added yet."}
//             </p>

//             {!application.notes && (
//               <button
//                 type="button"
//                 onClick={openEdit}
//                 className="mt-4 text-sm font-semibold text-indigo-600 hover:text-indigo-800"
//               >
//                 Add a note
//               </button>
//             )}
//           </Card>
//         </div>

//         {/* Side column */}

//         <div className="space-y-6">
//           <Card title="Details">
//             <dl className="-my-3 divide-y divide-slate-100">
//               <DetailRow label="Company">
//                 {application.company}
//               </DetailRow>

//               <DetailRow label="Role">
//                 {application.role}
//               </DetailRow>

//               <DetailRow label="Location">
//                 {application.location || "Not specified"}
//               </DetailRow>

//               <DetailRow label="Job type">
//                 {application.jobType}
//               </DetailRow>

//               <DetailRow label="Website">
//                 {websiteHref ? (
//                   <a
//                     href={websiteHref}
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="break-all text-indigo-600 hover:underline"
//                   >
//                     {domain}
//                   </a>
//                 ) : (
//                   "Not added"
//                 )}
//               </DetailRow>
//             </dl>
//           </Card>

//           <Card title="Actions">
//             <div className="space-y-3">
//               {application.jobLink ? (
//                 <a
//                   href={application.jobLink}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className="block w-full rounded-lg border border-slate-300 px-4 py-2.5 text-center text-sm font-semibold text-slate-700 hover:bg-slate-50"
//                 >
//                   Open job posting
//                 </a>
//               ) : (
//                 <p className="text-sm text-slate-500">
//                   No job posting link saved.
//                 </p>
//               )}

//               <button
//                 type="button"
//                 onClick={handleDelete}
//                 disabled={deleting}
//                 className="w-full rounded-lg border border-rose-200 px-4 py-2.5 text-sm font-semibold text-rose-600 hover:bg-rose-50 disabled:opacity-50"
//               >
//                 {deleting ? "Deleting..." : "Delete application"}
//               </button>
//             </div>
//           </Card>
//         </div>
//       </div>

//       {/* Edit modal */}

//       {editing && (
//         <div
//           className="fixed inset-0 z-[70] flex items-center justify-center overflow-y-auto bg-slate-950/50 p-4"
//           onMouseDown={(e) => {
//             if (e.target === e.currentTarget && !saving) {
//               closeModal();
//             }
//           }}
//         >
//           <div
//             role="dialog"
//             aria-modal="true"
//             aria-labelledby="edit-title"
//             className="my-auto w-full max-w-2xl rounded-2xl bg-white p-6 shadow-2xl sm:p-8"
//           >
//             <div className="mb-6 flex items-start justify-between gap-4">
//               <div>
//                 <h2
//                   id="edit-title"
//                   className="text-xl font-semibold text-slate-900"
//                 >
//                   Edit application
//                 </h2>

//                 <p className="mt-1 text-sm text-slate-500">
//                   Update the details for this application.
//                 </p>
//               </div>

//               <button
//                 type="button"
//                 onClick={closeModal}
//                 disabled={saving}
//                 className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
//                 aria-label="Close edit form"
//               >
//                 ✕
//               </button>
//             </div>

//             {formError && (
//               <div
//                 role="alert"
//                 className="mb-5 rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700"
//               >
//                 {formError}
//               </div>
//             )}

//             <form onSubmit={handleUpdate} className="space-y-6">
//               <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

//                 <div>
//                   <label htmlFor="company" className={labelClass}>
//                     Company name *
//                   </label>

//                   <input
//                     id="company"
//                     name="company"
//                     value={formData.company}
//                     onChange={handleChange}
//                     required
//                     className={inputClass}
//                   />
//                 </div>

//                 <div>
//                   <label htmlFor="companyWebsite" className={labelClass}>
//                     Company website
//                   </label>

//                   <input
//                     id="companyWebsite"
//                     name="companyWebsite"
//                     value={formData.companyWebsite}
//                     onChange={handleChange}
//                     placeholder="example.com (used for the logo)"
//                     className={inputClass}
//                   />
//                 </div>

//                 <div>
//                   <label htmlFor="role" className={labelClass}>
//                     Job role *
//                   </label>

//                   <input
//                     id="role"
//                     name="role"
//                     value={formData.role}
//                     onChange={handleChange}
//                     required
//                     className={inputClass}
//                   />
//                 </div>

//                 <div>
//                   <label htmlFor="location" className={labelClass}>
//                     Location
//                   </label>

//                   <input
//                     id="location"
//                     name="location"
//                     value={formData.location}
//                     onChange={handleChange}
//                     className={inputClass}
//                   />
//                 </div>

//                 <div>
//                   <label htmlFor="jobType" className={labelClass}>
//                     Job type
//                   </label>

//                   <select
//                     id="jobType"
//                     name="jobType"
//                     value={formData.jobType}
//                     onChange={handleChange}
//                     className={inputClass}
//                   >
//                     {JOB_TYPES.map((type) => (
//                       <option key={type} value={type}>
//                         {type}
//                       </option>
//                     ))}
//                   </select>
//                 </div>

//                 <div>
//                   <label htmlFor="status" className={labelClass}>
//                     Status
//                   </label>

//                   <select
//                     id="status"
//                     name="status"
//                     value={formData.status}
//                     onChange={handleChange}
//                     className={inputClass}
//                   >
//                     {STATUSES.map((status) => (
//                       <option key={status} value={status}>
//                         {status}
//                       </option>
//                     ))}
//                   </select>
//                 </div>

//                 <div>
//                   <label htmlFor="appliedDate" className={labelClass}>
//                     Applied date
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

//                 <div>
//                   <label htmlFor="jobLink" className={labelClass}>
//                     Job posting URL
//                   </label>

//                   <input
//                     id="jobLink"
//                     type="url"
//                     name="jobLink"
//                     value={formData.jobLink}
//                     onChange={handleChange}
//                     placeholder="https://example.com/job"
//                     className={inputClass}
//                   />
//                 </div>

//                 <div className="sm:col-span-2">
//                   <label htmlFor="notes" className={labelClass}>
//                     Notes
//                   </label>

//                   <textarea
//                     id="notes"
//                     name="notes"
//                     rows="4"
//                     value={formData.notes}
//                     onChange={handleChange}
//                     className={inputClass}
//                   />
//                 </div>
//               </div>

//               <div className="flex flex-col-reverse justify-end gap-3 border-t border-slate-100 pt-6 sm:flex-row">
//                 <button
//                   type="button"
//                   onClick={closeModal}
//                   disabled={saving}
//                   className="rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50"
//                 >
//                   Cancel
//                 </button>

//                 <button
//                   type="submit"
//                   disabled={saving}
//                   className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-50"
//                 >
//                   {saving ? "Saving..." : "Save changes"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// export default ApplicationDetails;


import { useCallback, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
  getApplications,
  updateApplication,
  deleteApplication,
} from "../services/applicationService";

import StatusCelebration from "../components/StatusCelebration";
import { getStatusCelebration } from "../utils/statusCelebration";

// Constants

const LIST_PATH = "/dashboard/applications";

const AVATAR_COLORS = [
  "bg-indigo-100 text-indigo-700",
  "bg-sky-100 text-sky-700",
  "bg-emerald-100 text-emerald-700",
  "bg-amber-100 text-amber-700",
  "bg-rose-100 text-rose-700",
  "bg-violet-100 text-violet-700",
  "bg-teal-100 text-teal-700",
];

const SIZES = {
  sm: "h-10 w-10 rounded-xl text-sm",
  md: "h-14 w-14 rounded-2xl text-base",
  lg: "h-20 w-20 rounded-2xl text-2xl",
};

const PROGRESS_STEPS = [
  "Applied",
  "Assessment",
  "Interview",
  "Offered",
];

const STATUSES = [...PROGRESS_STEPS, "Rejected"];

const JOB_TYPES = [
  "Internship",
  "Full-time",
  "Part-time",
  "Contract",
];

const STATUS_STYLES = {
  Applied: "bg-blue-50 text-blue-700 ring-blue-200",
  Assessment: "bg-orange-50 text-orange-700 ring-orange-200",
  Interview: "bg-amber-50 text-amber-700 ring-amber-200",
  Offered: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  Rejected: "bg-rose-50 text-rose-700 ring-rose-200",
};

const STATUS_DOTS = {
  Applied: "bg-blue-500",
  Assessment: "bg-orange-500",
  Interview: "bg-amber-500",
  Offered: "bg-emerald-500",
  Rejected: "bg-rose-500",
};

const inputClass =
  "mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-800 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100";

const labelClass = "text-sm font-medium text-slate-700";

// Helper functions

const getInitials = (name = "") =>
  name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase())
    .join("") || "?";

const hashString = (value = "") =>
  [...value].reduce(
    (total, char) => total + char.charCodeAt(0),
    0
  );

const getCompanyDomain = (website, company = "") => {
  if (website?.trim()) {
    try {
      const url = new URL(
        website.startsWith("http")
          ? website
          : `https://${website}`
      );

      return url.hostname.replace(/^www\./, "");
    } catch {
      // Fall through to company-name fallback.
    }
  }

  const cleaned = company
    .toLowerCase()
    .replace(
      /\b(pvt|private|ltd|limited|inc|llc|llp|corp|corporation|technologies|technology|solutions|labs|software|systems|india)\b/g,
      ""
    )
    .replace(/[^a-z0-9]/g, "");

  return cleaned ? `${cleaned}.com` : "";
};

const formatDate = (value) => {
  if (!value) return "Not available";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "Not available";
  }

  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
};

const toInputDate = (value) => {
  if (!value) return "";

  const date = new Date(value);

  return Number.isNaN(date.getTime())
    ? ""
    : date.toISOString().split("T")[0];
};

const daysAgo = (value) => {
  if (!value) return "Not available";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "Not available";
  }

  const days = Math.floor(
    (Date.now() - date.getTime()) / 86400000
  );

  if (days <= 0) return "Today";
  if (days === 1) return "1 day ago";

  return `${days} days ago`;
};

const normalizeApplication = (application) => ({
  company: application.company || "",
  companyWebsite: application.companyWebsite || "",
  role: application.role || "",
  location: application.location || "",
  jobType: application.jobType || "Full-time",
  status: application.status || "Applied",
  appliedDate: toInputDate(application.appliedDate),
  jobLink: application.jobLink || "",
  notes: application.notes || "",
});

// Company Logo

function CompanyLogo({ company, website, size = "md" }) {
  const [failed, setFailed] = useState(false);

  const domain = getCompanyDomain(website, company);

  useEffect(() => {
    setFailed(false);
  }, [domain]);

  const base = `${SIZES[size] || SIZES.md} shrink-0 overflow-hidden`;

  if (!domain || failed) {
    return (
      <div
        className={`${base} flex items-center justify-center font-bold ${
          AVATAR_COLORS[
            hashString(company) % AVATAR_COLORS.length
          ]
        }`}
        aria-hidden="true"
      >
        {getInitials(company)}
      </div>
    );
  }

  return (
    <div
      className={`${base} flex items-center justify-center border border-slate-200 bg-white p-2.5`}
    >
      <img
        src={`https://www.google.com/s2/favicons?domain=${domain}&sz=128`}
        alt={`${company} logo`}
        loading="lazy"
        className="h-full w-full object-contain"
        onError={() => setFailed(true)}
        onLoad={(e) => {
          if (e.currentTarget.naturalWidth < 32) {
            setFailed(true);
          }
        }}
      />
    </div>
  );
}

// Status Badge

function StatusBadge({ status }) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm font-medium ring-1 ring-inset ${
        STATUS_STYLES[status] ||
        "bg-slate-100 text-slate-600 ring-slate-200"
      }`}
    >
      <span
        className={`h-2 w-2 rounded-full ${
          STATUS_DOTS[status] || "bg-slate-400"
        }`}
      />

      {status}
    </span>
  );
}

// Reusable Card

function Card({
  title,
  description,
  children,
  className = "",
}) {
  return (
    <section
      className={`rounded-2xl border border-slate-200 bg-white p-6 shadow-sm ${className}`}
    >
      {title && (
        <div className="mb-5">
          <h2 className="text-base font-semibold text-slate-900">
            {title}
          </h2>

          {description && (
            <p className="mt-0.5 text-sm text-slate-500">
              {description}
            </p>
          )}
        </div>
      )}

      {children}
    </section>
  );
}

// Detail Row

function DetailRow({ label, children }) {
  return (
    <div className="flex items-start justify-between gap-4 py-3">
      <dt className="text-sm text-slate-500">
        {label}
      </dt>

      <dd className="text-right text-sm font-medium text-slate-900">
        {children}
      </dd>
    </div>
  );
}

// Alert Component

function Alert({ type, children, onClose }) {
  const styles =
    type === "success"
      ? "border-emerald-200 bg-emerald-50 text-emerald-700"
      : "border-rose-200 bg-rose-50 text-rose-700";

  return (
    <div
      role={type === "error" ? "alert" : "status"}
      className={`flex items-start justify-between gap-3 rounded-xl border px-4 py-3 text-sm ${styles}`}
    >
      <span>{children}</span>

      <button
        type="button"
        onClick={onClose}
        className="font-semibold opacity-70 hover:opacity-100"
        aria-label="Dismiss message"
      >
        ✕
      </button>
    </div>
  );
}

// Application Progress Tracker

function ProgressTracker({ status }) {
  if (status === "Rejected") {
    return (
      <div className="rounded-xl border border-rose-200 bg-rose-50 p-4">
        <p className="text-sm font-semibold text-rose-700">
          This application was rejected
        </p>

        <p className="mt-1 text-sm text-rose-600">
          It is no longer active. Change the status above
          if that is a mistake.
        </p>
      </div>
    );
  }

  const currentIndex = PROGRESS_STEPS.indexOf(status);

  // Handle unknown or invalid statuses
  if (currentIndex === -1) {
    return (
      <p className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-600">
        Unknown application status. Select a valid status
        above.
      </p>
    );
  }

  return (
    <ol
      className="flex items-start"
      aria-label="Application progress"
    >
      {PROGRESS_STEPS.map((step, index) => {
        const reached = index <= currentIndex;
        const current = index === currentIndex;

        return (
          <li
            key={step}
            aria-current={current ? "step" : undefined}
            className="relative flex min-w-0 flex-1 flex-col items-center"
          >
            {index !== 0 && (
              <span
                className={`absolute right-1/2 top-[17px] h-0.5 w-full ${
                  reached
                    ? "bg-indigo-600"
                    : "bg-slate-200"
                }`}
              />
            )}

            <span
              className={`relative z-10 flex h-9 w-9 items-center justify-center rounded-full text-sm font-semibold ${
                reached
                  ? "bg-indigo-600 text-white"
                  : "border border-slate-200 bg-white text-slate-400"
              } ${current ? "ring-4 ring-indigo-100" : ""}`}
            >
              {reached && !current ? "✓" : index + 1}
            </span>

            <span
              className={`mt-3 w-full break-words px-0.5 text-center text-xs sm:text-sm ${
                reached
                  ? "font-semibold text-slate-900"
                  : "text-slate-400"
              }`}
            >
              {step}
            </span>
          </li>
        );
      })}
    </ol>
  );
}

// Main Application Details Page

function ApplicationDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [application, setApplication] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  // Celebration popup state
  const [celebration, setCelebration] = useState(null);

  // Edit form state
  const [editing, setEditing] = useState(false);

  const [formData, setFormData] = useState(
    normalizeApplication({})
  );

  const [formError, setFormError] = useState("");
  const [saving, setSaving] = useState(false);

  const [statusUpdating, setStatusUpdating] =
    useState(false);

  const [deleting, setDeleting] = useState(false);

  // Prevent conflicting operations
  const isMutating = saving || statusUpdating || deleting;

  // Load Application

  const fetchApplication = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getApplications();

      const applications = Array.isArray(response)
        ? response
        : Array.isArray(response?.data)
          ? response.data
          : [];

      const found = applications.find(
        (item) => item._id === id
      );

      if (!found) {
        setApplication(null);
        setError("Application not found.");
        return;
      }

      setApplication(found);
    } catch (err) {
      console.error(err);

      setError(
        err.response?.data?.message ||
          "Unable to load application details."
      );
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchApplication();
  }, [fetchApplication]);

  // Automatically dismiss success messages

  useEffect(() => {
    if (!message) return undefined;

    const timer = setTimeout(() => {
      setMessage("");
    }, 4000);

    return () => clearTimeout(timer);
  }, [message]);

  // Close Edit Modal

  const closeModal = useCallback(() => {
    setEditing(false);
    setFormError("");
  }, []);

  // Handle Escape key and body scrolling

  useEffect(() => {
    if (!editing) return undefined;

    const onKeyDown = (e) => {
      if (e.key === "Escape" && !saving) {
        closeModal();
      }
    };

    const previousOverflow =
      document.body.style.overflow;

    document.body.style.overflow = "hidden";

    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;

      window.removeEventListener(
        "keydown",
        onKeyDown
      );
    };
  }, [editing, saving, closeModal]);

  // Open Edit Modal

  const openEdit = () => {
    if (!application || isMutating) return;

    setFormData(normalizeApplication(application));
    setFormError("");
    setMessage("");
    setEditing(true);
  };

  // Handle Form Changes

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // Update local state using the server response

  const applyUpdatedApplication = (
    previousStatus,
    response
  ) => {
    if (
      !response?.success ||
      response.data?._id !== id
    ) {
      throw new Error(
        "The API did not return the updated application."
      );
    }

    setApplication(response.data);

    setCelebration(
      getStatusCelebration(previousStatus, response)
    );
  };

  // Update Application Through Edit Form

  const handleUpdate = async (e) => {
    e.preventDefault();

    if (!application || isMutating) return;

    if (
      !formData.company.trim() ||
      !formData.role.trim()
    ) {
      setFormError(
        "Company name and job role are required."
      );

      return;
    }

    // Validate application status

    if (!STATUSES.includes(formData.status)) {
      setFormError("Invalid application status.");
      return;
    }

    try {
      setSaving(true);
      setFormError("");

      const previousStatus = application.status;

      const response = await updateApplication(id, {
        ...formData,
        company: formData.company.trim(),
        companyWebsite: formData.companyWebsite.trim(),
        role: formData.role.trim(),
      });

      // Use the updated application returned by the API

      applyUpdatedApplication(
        previousStatus,
        response
      );

      closeModal();

      setMessage("Application updated.");
    } catch (err) {
      console.error(err);

      setFormError(
        err.response?.data?.message ||
          "Unable to update application."
      );
    } finally {
      setSaving(false);
    }
  };

  // Quick Status Update

  const handleStatusChange = async (e) => {
    const status = e.target.value;

    if (!application || isMutating || editing) {
      return;
    }

    // Avoid unnecessary API calls

    if (status === application.status) return;

    // Validate status

    if (!STATUSES.includes(status)) {
      setError("Invalid application status.");
      return;
    }

    try {
      setStatusUpdating(true);
      setError("");
      setMessage("");

      const previousStatus = application.status;

      // Send only the field that has changed

      const response = await updateApplication(id, {
        status,
      });

      // Update React state from the server response

      applyUpdatedApplication(
        previousStatus,
        response
      );

      setMessage(
        `Status changed to ${response.data.status}.`
      );
    } catch (err) {
      console.error(err);

      setError(
        err.response?.data?.message ||
          "Unable to update status."
      );
    } finally {
      setStatusUpdating(false);
    }
  };

  // Delete Application

  const handleDelete = async () => {
    if (!application || isMutating || editing) {
      return;
    }

    const confirmed = window.confirm(
      `Delete your application to ${application.company}? This can't be undone.`
    );

    if (!confirmed) return;

    try {
      setDeleting(true);
      setError("");

      await deleteApplication(id);

      navigate(LIST_PATH, {
        replace: true,
      });
    } catch (err) {
      console.error(err);

      setError(
        err.response?.data?.message ||
          "Unable to delete application."
      );

      setDeleting(false);
    }
  };

  // Loading State

  if (loading) {
    return (
      <div
        className="space-y-6"
        aria-busy="true"
        aria-label="Loading"
      >
        <div className="h-5 w-40 animate-pulse rounded bg-slate-200" />

        <div className="h-44 animate-pulse rounded-2xl border border-slate-200 bg-white" />

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="h-64 animate-pulse rounded-2xl border border-slate-200 bg-white lg:col-span-2" />

          <div className="h-64 animate-pulse rounded-2xl border border-slate-200 bg-white" />
        </div>
      </div>
    );
  }

  // Application Not Found

  if (!application) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white px-6 py-16 text-center">
        <h1 className="text-xl font-semibold text-slate-900">
          Application not found
        </h1>

        <p className="mt-2 text-sm text-slate-500">
          {error ||
            "This application may have been deleted."}
        </p>

        <button
          type="button"
          onClick={() => navigate(LIST_PATH)}
          className="mt-6 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
        >
          Back to applications
        </button>
      </div>
    );
  }

  const domain = getCompanyDomain(
    application.companyWebsite,
    application.company
  );

  const websiteHref = application.companyWebsite
    ? application.companyWebsite.startsWith("http")
      ? application.companyWebsite
      : `https://${application.companyWebsite}`
    : "";

  return (
    <div className="space-y-6">

      {/* Celebration Popup */}

      {celebration && (
        <StatusCelebration
          celebration={celebration}
          onClose={() => setCelebration(null)}
        />
      )}

      {/* Back Button */}

      <button
        type="button"
        onClick={() => navigate(LIST_PATH)}
        className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-indigo-600"
      >
        <span aria-hidden="true">←</span>
        Back to applications
      </button>

      {/* Success and Error Alerts */}

      {message && (
        <Alert
          type="success"
          onClose={() => setMessage("")}
        >
          {message}
        </Alert>
      )}

      {error && (
        <Alert
          type="error"
          onClose={() => setError("")}
        >
          {error}
        </Alert>
      )}

      {/* Application Header */}

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">

          <div className="flex items-start gap-5">
            <CompanyLogo
              size="lg"
              company={application.company}
              website={application.companyWebsite}
            />

            <div className="min-w-0">
              <h1 className="text-2xl font-bold tracking-tight text-slate-900">
                {application.role}
              </h1>

              <p className="mt-1 text-base text-slate-600">
                {application.company}

                {application.location
                  ? ` · ${application.location}`
                  : ""}
              </p>

              <div className="mt-3 flex flex-wrap items-center gap-2">

                <StatusBadge
                  status={application.status}
                />

                <span className="rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-600">
                  {application.jobType}
                </span>

              </div>
            </div>
          </div>

          {/* Status Dropdown and Edit Button */}

          <div className="flex flex-wrap items-end gap-3">
            <div>
              <label
                htmlFor="quick-status"
                className="block text-xs font-medium text-slate-500"
              >
                Update status
              </label>

              <select
                id="quick-status"
                value={application.status || ""}
                onChange={handleStatusChange}
                disabled={isMutating || editing}
                className="mt-1 rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm font-medium text-slate-800 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 disabled:opacity-60"
              >
                {!STATUSES.includes(
                  application.status
                ) && (
                  <option
                    value={application.status || ""}
                    disabled
                  >
                    Unknown status
                  </option>
                )}

                {STATUSES.map((status) => (
                  <option
                    key={status}
                    value={status}
                  >
                    {status}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              onClick={openEdit}
              disabled={isMutating || editing}
              className="rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-50"
            >
              Edit application
            </button>
          </div>
        </div>

        {/* Application Dates */}

        <dl className="mt-8 grid grid-cols-1 gap-6 border-t border-slate-100 pt-6 sm:grid-cols-3">

          <div>
            <dt className="text-sm text-slate-500">
              Applied on
            </dt>

            <dd className="mt-1 text-base font-semibold text-slate-900">
              {formatDate(application.appliedDate)}
            </dd>
          </div>

          <div>
            <dt className="text-sm text-slate-500">
              Time since applying
            </dt>

            <dd className="mt-1 text-base font-semibold text-slate-900">
              {daysAgo(application.appliedDate)}
            </dd>
          </div>

          <div>
            <dt className="text-sm text-slate-500">
              Last updated
            </dt>

            <dd className="mt-1 text-base font-semibold text-slate-900">
              {formatDate(application.updatedAt)}
            </dd>
          </div>

        </dl>
      </section>

      {/* Main Content */}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">

        {/* Main Column */}

        <div className="space-y-6 lg:col-span-2">

          <Card
            title="Application progress"
            description="Where this application stands right now."
          >
            <ProgressTracker
              status={application.status}
            />
          </Card>

          <Card
            title="Notes"
            description="Your private notes for this role."
          >
            <p className="whitespace-pre-wrap text-base leading-7 text-slate-700">
              {application.notes ||
                "No notes added yet."}
            </p>

            {!application.notes && (
              <button
                type="button"
                onClick={openEdit}
                disabled={isMutating || editing}
                className="mt-4 text-sm font-semibold text-indigo-600 hover:text-indigo-800 disabled:opacity-50"
              >
                Add a note
              </button>
            )}
          </Card>

        </div>

        {/* Side Column */}

        <div className="space-y-6">

          <Card title="Details">
            <dl className="-my-3 divide-y divide-slate-100">

              <DetailRow label="Company">
                {application.company}
              </DetailRow>

              <DetailRow label="Role">
                {application.role}
              </DetailRow>

              <DetailRow label="Location">
                {application.location ||
                  "Not specified"}
              </DetailRow>

              <DetailRow label="Job type">
                {application.jobType}
              </DetailRow>

              <DetailRow label="Website">
                {websiteHref ? (
                  <a
                    href={websiteHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="break-all text-indigo-600 hover:underline"
                  >
                    {domain}
                  </a>
                ) : (
                  "Not added"
                )}
              </DetailRow>

            </dl>
          </Card>

          <Card title="Actions">
            <div className="space-y-3">

              {application.jobLink ? (
                <a
                  href={application.jobLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full rounded-lg border border-slate-300 px-4 py-2.5 text-center text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Open job posting
                </a>
              ) : (
                <p className="text-sm text-slate-500">
                  No job posting link saved.
                </p>
              )}

              <button
                type="button"
                onClick={handleDelete}
                disabled={isMutating || editing}
                className="w-full rounded-lg border border-rose-200 px-4 py-2.5 text-sm font-semibold text-rose-600 hover:bg-rose-50 disabled:opacity-50"
              >
                {deleting
                  ? "Deleting..."
                  : "Delete application"}
              </button>

            </div>
          </Card>

        </div>
      </div>

      {/* Edit Application Modal */}

      {editing && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center overflow-y-auto bg-slate-950/50 p-4"
          onMouseDown={(e) => {
            if (
              e.target === e.currentTarget &&
              !saving
            ) {
              closeModal();
            }
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="edit-title"
            className="my-auto w-full max-w-2xl rounded-2xl bg-white p-6 shadow-2xl sm:p-8"
          >

            {/* Modal Header */}

            <div className="mb-6 flex items-start justify-between gap-4">
              <div>
                <h2
                  id="edit-title"
                  className="text-xl font-semibold text-slate-900"
                >
                  Edit application
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Update the details for this
                  application.
                </p>
              </div>

              <button
                type="button"
                onClick={closeModal}
                disabled={saving}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
                aria-label="Close edit form"
              >
                ✕
              </button>
            </div>

            {/* Form Error */}

            {formError && (
              <div
                role="alert"
                className="mb-5 rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700"
              >
                {formError}
              </div>
            )}

            {/* Edit Form */}

            <form
              onSubmit={handleUpdate}
              className="space-y-6"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                {/* Company Name */}

                <div>
                  <label
                    htmlFor="company"
                    className={labelClass}
                  >
                    Company name *
                  </label>

                  <input
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    required
                    className={inputClass}
                  />
                </div>

                {/* Company Website */}

                <div>
                  <label
                    htmlFor="companyWebsite"
                    className={labelClass}
                  >
                    Company website
                  </label>

                  <input
                    id="companyWebsite"
                    name="companyWebsite"
                    value={formData.companyWebsite}
                    onChange={handleChange}
                    placeholder="example.com (used for the logo)"
                    className={inputClass}
                  />
                </div>

                {/* Job Role */}

                <div>
                  <label
                    htmlFor="role"
                    className={labelClass}
                  >
                    Job role *
                  </label>

                  <input
                    id="role"
                    name="role"
                    value={formData.role}
                    onChange={handleChange}
                    required
                    className={inputClass}
                  />
                </div>

                {/* Location */}

                <div>
                  <label
                    htmlFor="location"
                    className={labelClass}
                  >
                    Location
                  </label>

                  <input
                    id="location"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    className={inputClass}
                  />
                </div>

                {/* Job Type */}

                <div>
                  <label
                    htmlFor="jobType"
                    className={labelClass}
                  >
                    Job type
                  </label>

                  <select
                    id="jobType"
                    name="jobType"
                    value={formData.jobType}
                    onChange={handleChange}
                    className={inputClass}
                  >
                    {JOB_TYPES.map((type) => (
                      <option
                        key={type}
                        value={type}
                      >
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Application Status */}

                <div>
                  <label
                    htmlFor="status"
                    className={labelClass}
                  >
                    Status
                  </label>

                  <select
                    id="status"
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                    className={inputClass}
                  >
                    {!STATUSES.includes(
                      formData.status
                    ) && (
                      <option
                        value={formData.status}
                        disabled
                      >
                        Unknown status
                      </option>
                    )}

                    {STATUSES.map((status) => (
                      <option
                        key={status}
                        value={status}
                      >
                        {status}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Applied Date */}

                <div>
                  <label
                    htmlFor="appliedDate"
                    className={labelClass}
                  >
                    Applied date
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

                {/* Job Posting URL */}

                <div>
                  <label
                    htmlFor="jobLink"
                    className={labelClass}
                  >
                    Job posting URL
                  </label>

                  <input
                    id="jobLink"
                    type="url"
                    name="jobLink"
                    value={formData.jobLink}
                    onChange={handleChange}
                    placeholder="https://example.com/job"
                    className={inputClass}
                  />
                </div>

                {/* Notes */}

                <div className="sm:col-span-2">
                  <label
                    htmlFor="notes"
                    className={labelClass}
                  >
                    Notes
                  </label>

                  <textarea
                    id="notes"
                    name="notes"
                    rows="4"
                    value={formData.notes}
                    onChange={handleChange}
                    className={inputClass}
                  />
                </div>

              </div>

              {/* Form Actions */}

              <div className="flex flex-col-reverse justify-end gap-3 border-t border-slate-100 pt-6 sm:flex-row">

                <button
                  type="button"
                  onClick={closeModal}
                  disabled={saving}
                  className="rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={isMutating}
                  className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-50"
                >
                  {saving
                    ? "Saving..."
                    : "Save changes"}
                </button>

              </div>
            </form>

          </div>
        </div>
      )}
    </div>
  );
}

export default ApplicationDetails;