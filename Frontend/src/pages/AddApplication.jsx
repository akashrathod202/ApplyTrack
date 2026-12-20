 
 
// import { useState } from "react";
// import API from "../services/api";

// function AddApplication({ onSuccess }) {
//   const [formData, setFormData] = useState({
//     company: "",
//     role: "",
//     location: "",
//     jobType: "Full-time",
//     status: "Applied",
//     appliedDate: new Date().toISOString().split("T")[0],
//     jobLink: "",
//     notes: "",
//   });

//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");
//   const [success, setSuccess] = useState("");

//   const handleChange = (e) => {
//     const { name, value } = e.target;

//     setFormData((previousData) => ({
//       ...previousData,
//       [name]: value,
//     }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     setError("");
//     setSuccess("");

//     if (!formData.company.trim() || !formData.role.trim()) {
//       setError("Company name and job role are required.");
//       return;
//     }

//     try {
//       setLoading(true);

//       await API.post("/applications", {
//         ...formData,
//         company: formData.company.trim(),
//         role: formData.role.trim(),
//       });

//       setSuccess("Application saved successfully!");

//       setTimeout(() => {
//         onSuccess();
//       }, 700);
//     } catch (err) {
//       console.error(err);
//       setError(
//         err.response?.data?.message ||
//           "Unable to save application. Please try again."
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   const inputClass =
//     "mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-100";

//   const labelClass = "text-sm font-semibold text-slate-700";

//   return (
//     <div className="mx-auto max-w-4xl space-y-6">
//       <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
//         <div className="mb-8 border-b border-slate-100 pb-6">
//           <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-2xl text-indigo-600">
//             +
//           </div>

//           <h2 className="text-xl font-bold text-slate-900">
//             New Job Application
//           </h2>

//           <p className="mt-1 text-sm text-slate-500">
//             Enter the details below to keep your job search organized.
//           </p>
//         </div>

//         {error && (
//           <div
//             role="alert"
//             className="mb-6 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700"
//           >
//             {error}
//           </div>
//         )}

//         {success && (
//           <div
//             role="status"
//             className="mb-6 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700"
//           >
//             {success}
//           </div>
//         )}

//         <form onSubmit={handleSubmit} className="space-y-8">
//           <section>
//             <h3 className="mb-5 text-sm font-bold uppercase tracking-wider text-slate-400">
//               Company Information
//             </h3>

//             <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
//               <div>
//                 <label htmlFor="company" className={labelClass}>
//                   Company Name <span className="text-rose-500">*</span>
//                 </label>

//                 <input
//                   id="company"
//                   name="company"
//                   type="text"
//                   placeholder="e.g. Google"
//                   value={formData.company}
//                   onChange={handleChange}
//                   required
//                   maxLength={100}
//                   className={inputClass}
//                 />
//               </div>

//               <div>
//                 <label htmlFor="role" className={labelClass}>
//                   Job Role <span className="text-rose-500">*</span>
//                 </label>

//                 <input
//                   id="role"
//                   name="role"
//                   type="text"
//                   placeholder="e.g. Software Developer"
//                   value={formData.role}
//                   onChange={handleChange}
//                   required
//                   maxLength={100}
//                   className={inputClass}
//                 />
//               </div>

//               <div>
//                 <label htmlFor="location" className={labelClass}>
//                   Location
//                 </label>

//                 <input
//                   id="location"
//                   name="location"
//                   type="text"
//                   placeholder="e.g. Pune, Maharashtra"
//                   value={formData.location}
//                   onChange={handleChange}
//                   className={inputClass}
//                 />
//               </div>

//               <div>
//                 <label htmlFor="jobType" className={labelClass}>
//                   Employment Type
//                 </label>

//                 <select
//                   id="jobType"
//                   name="jobType"
//                   value={formData.jobType}
//                   onChange={handleChange}
//                   className={inputClass}
//                 >
//                   <option value="Internship">Internship</option>
//                   <option value="Full-time">Full-time</option>
//                   <option value="Part-time">Part-time</option>
//                   <option value="Contract">Contract</option>
//                 </select>
//               </div>
//             </div>
//           </section>

//           <section>
//             <h3 className="mb-5 text-sm font-bold uppercase tracking-wider text-slate-400">
//               Application Details
//             </h3>

//             <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
//               <div>
//                 <label htmlFor="status" className={labelClass}>
//                   Application Status
//                 </label>

//                 <select
//                   id="status"
//                   name="status"
//                   value={formData.status}
//                   onChange={handleChange}
//                   className={inputClass}
//                 >
//                   <option value="Applied">Applied</option>
//                   <option value="Interview">Interview</option>
//                   <option value="Offered">Offered</option>
//                   <option value="Rejected">Rejected</option>
//                 </select>
//               </div>

//               <div>
//                 <label htmlFor="appliedDate" className={labelClass}>
//                   Applied Date
//                 </label>

//                 <input
//                   id="appliedDate"
//                   name="appliedDate"
//                   type="date"
//                   value={formData.appliedDate}
//                   onChange={handleChange}
//                   className={inputClass}
//                 />
//               </div>

//               <div className="sm:col-span-2">
//                 <label htmlFor="jobLink" className={labelClass}>
//                   Job Posting URL
//                 </label>

//                 <input
//                   id="jobLink"
//                   name="jobLink"
//                   type="url"
//                   placeholder="https://company.com/careers/job"
//                   value={formData.jobLink}
//                   onChange={handleChange}
//                   className={inputClass}
//                 />
//               </div>
//             </div>
//           </section>

//           <section>
//             <h3 className="mb-5 text-sm font-bold uppercase tracking-wider text-slate-400">
//               Additional Notes
//             </h3>

//             <div>
//               <label htmlFor="notes" className={labelClass}>
//                 Notes
//               </label>

//               <textarea
//                 id="notes"
//                 name="notes"
//                 rows="4"
//                 maxLength={1000}
//                 placeholder="Add interview details, recruiter information, or reminders..."
//                 value={formData.notes}
//                 onChange={handleChange}
//                 className={`${inputClass} resize-y`}
//               />

//               <p className="mt-2 text-right text-xs text-slate-400">
//                 {formData.notes.length}/1000 characters
//               </p>
//             </div>
//           </section>

//           <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-6 sm:flex-row sm:justify-end">
//             <button
//               type="button"
//               onClick={() => onSuccess()}
//               disabled={loading}
//               className="rounded-xl border border-slate-200 px-6 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 disabled:opacity-50"
//             >
//               Cancel
//             </button>

//             <button
//               type="submit"
//               disabled={loading}
//               className="rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-600/20 transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
//             >
//               {loading ? "Saving Application..." : "Save Application"}
//             </button>
//           </div>
//         </form>
//       </div>

//       <p className="text-center text-xs text-slate-400">
//         Your application details are stored securely in your ApplyTrack database.
//       </p>
//     </div>
//   );
// }

// export default AddApplication;
import { useEffect, useRef, useState } from "react";
import API from "../services/api";

const JOB_TYPES = ["Full-time", "Internship", "Part-time", "Contract"];

const STATUSES = [
  {
    value: "Applied",
    dot: "bg-indigo-500",
    badge: "bg-indigo-50 text-indigo-700 ring-indigo-200",
    selected: "peer-checked:border-indigo-500 peer-checked:bg-indigo-50",
  },
  {
    value: "Interview",
    dot: "bg-amber-500",
    badge: "bg-amber-50 text-amber-800 ring-amber-200",
    selected: "peer-checked:border-amber-500 peer-checked:bg-amber-50",
  },
  {
    value: "Offered",
    dot: "bg-emerald-500",
    badge: "bg-emerald-50 text-emerald-700 ring-emerald-200",
    selected: "peer-checked:border-emerald-500 peer-checked:bg-emerald-50",
  },
  {
    value: "Rejected",
    dot: "bg-rose-500",
    badge: "bg-rose-50 text-rose-700 ring-rose-200",
    selected: "peer-checked:border-rose-500 peer-checked:bg-rose-50",
  },
];

const NOTES_LIMIT = 1000;

// Local date (toISOString() is UTC and can show yesterday's date early in the morning in IST)
const getToday = () => {
  const now = new Date();
  return new Date(now.getTime() - now.getTimezoneOffset() * 60000)
    .toISOString()
    .split("T")[0];
};

const isValidUrl = (value) => {
  try {
    const { protocol } = new URL(value);
    return protocol === "http:" || protocol === "https:";
  } catch {
    return false;
  }
};

const formatDate = (value) => {
  if (!value) return "No date";
  const date = new Date(`${value}T00:00:00`);
  return Number.isNaN(date.getTime())
    ? "No date"
    : date.toLocaleDateString(undefined, {
        day: "numeric",
        month: "short",
        year: "numeric",
      });
};

const inputBase =
  "mt-1.5 w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:ring-2";
const inputOk = "border-slate-300 focus:border-indigo-500 focus:ring-indigo-100";
const inputBad = "border-rose-400 focus:border-rose-500 focus:ring-rose-100";

function Field({ id, label, required, error, hint, children }) {
  return (
    <div>
      <label htmlFor={id} className="text-sm font-medium text-slate-800">
        {label}
        {required && (
          <span className="ml-0.5 text-rose-500" aria-hidden="true">
            *
          </span>
        )}
      </label>
      {children}
      {error ? (
        <p id={`${id}-msg`} className="mt-1.5 text-xs text-rose-600">
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-msg`} className="mt-1.5 text-xs text-slate-500">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

function StatusBadge({ status }) {
  const config = STATUSES.find((s) => s.value === status) || STATUSES[0];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${config.badge}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${config.dot}`} />
      {status}
    </span>
  );
}

function AddApplication({ onSuccess }) {
  const [formData, setFormData] = useState({
    company: "",
    role: "",
    location: "",
    jobType: "Full-time",
    status: "Applied",
    appliedDate: getToday(),
    jobLink: "",
    notes: "",
  });
  const [fieldErrors, setFieldErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const redirectTimer = useRef(null);

  useEffect(() => () => clearTimeout(redirectTimer.current), []);

  const finish = () => onSuccess?.();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validate = () => {
    const errors = {};
    if (!formData.company.trim()) errors.company = "Enter the company name.";
    if (!formData.role.trim()) errors.role = "Enter the job role.";
    if (formData.jobLink.trim() && !isValidUrl(formData.jobLink.trim())) {
      errors.jobLink = "Enter a full link starting with https://";
    }
    return errors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading || success) return;

    setError("");
    const errors = validate();
    setFieldErrors(errors);
    if (Object.keys(errors).length) {
      document.getElementById(Object.keys(errors)[0])?.focus();
      return;
    }

    try {
      setLoading(true);
      await API.post("/applications", {
        ...formData,
        company: formData.company.trim(),
        role: formData.role.trim(),
        location: formData.location.trim(),
        jobLink: formData.jobLink.trim(),
        notes: formData.notes.trim(),
      });
      setSuccess(true);
      redirectTimer.current = setTimeout(finish, 900);
    } catch (err) {
      console.error(err);
      setError(
        err.response?.data?.message ||
          "Couldn't save the application. Check your connection and try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const describe = (id, hasMessage) => (hasMessage ? `${id}-msg` : undefined);
  const locked = loading || success;

  return (
    <div className="mx-auto max-w-6xl">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-slate-900">Add application</h2>
        <p className="mt-1 text-sm text-slate-500">
          Log a job you've applied to so you can follow it through to an answer.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
        <form
          onSubmit={handleSubmit}
          noValidate
          className="rounded-2xl border border-slate-200 bg-white shadow-sm"
        >
          <fieldset disabled={locked} className="min-w-0 space-y-8 p-5 sm:p-8">
            {error && (
              <div
                role="alert"
                className="rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700"
              >
                {error}
              </div>
            )}
            {success && (
              <div
                role="status"
                className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700"
              >
                Application saved. Taking you back to your list…
              </div>
            )}

            <section aria-labelledby="job-heading">
              <h3
                id="job-heading"
                className="text-base font-semibold text-slate-900"
              >
                The job
              </h3>

              <div className="mt-4 grid gap-5 sm:grid-cols-2">
                <Field
                  id="company"
                  label="Company"
                  required
                  error={fieldErrors.company}
                >
                  <input
                    id="company"
                    name="company"
                    type="text"
                    autoComplete="organization"
                    placeholder="Google"
                    maxLength={100}
                    value={formData.company}
                    onChange={handleChange}
                    aria-invalid={Boolean(fieldErrors.company)}
                    aria-describedby={describe("company", fieldErrors.company)}
                    className={`${inputBase} ${
                      fieldErrors.company ? inputBad : inputOk
                    }`}
                  />
                </Field>

                <Field
                  id="role"
                  label="Role"
                  required
                  error={fieldErrors.role}
                >
                  <input
                    id="role"
                    name="role"
                    type="text"
                    placeholder="MERN Stack Developer"
                    maxLength={100}
                    value={formData.role}
                    onChange={handleChange}
                    aria-invalid={Boolean(fieldErrors.role)}
                    aria-describedby={describe("role", fieldErrors.role)}
                    className={`${inputBase} ${
                      fieldErrors.role ? inputBad : inputOk
                    }`}
                  />
                </Field>

                <Field id="location" label="Location">
                  <input
                    id="location"
                    name="location"
                    type="text"
                    placeholder="Pune, Maharashtra or Remote"
                    maxLength={100}
                    value={formData.location}
                    onChange={handleChange}
                    className={`${inputBase} ${inputOk}`}
                  />
                </Field>

                <Field id="jobType" label="Job type">
                  <select
                    id="jobType"
                    name="jobType"
                    value={formData.jobType}
                    onChange={handleChange}
                    className={`${inputBase} ${inputOk}`}
                  >
                    {JOB_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </Field>

                <div className="sm:col-span-2">
                  <Field
                    id="jobLink"
                    label="Job posting link"
                    error={fieldErrors.jobLink}
                    hint="Save the link so you can reread the description before an interview."
                  >
                    <input
                      id="jobLink"
                      name="jobLink"
                      type="url"
                      inputMode="url"
                      placeholder="https://company.com/careers/job"
                      value={formData.jobLink}
                      onChange={handleChange}
                      aria-invalid={Boolean(fieldErrors.jobLink)}
                      aria-describedby="jobLink-msg"
                      className={`${inputBase} ${
                        fieldErrors.jobLink ? inputBad : inputOk
                      }`}
                    />
                  </Field>
                </div>
              </div>
            </section>

            <section
              aria-labelledby="progress-heading"
              className="border-t border-slate-100 pt-8"
            >
              <h3
                id="progress-heading"
                className="text-base font-semibold text-slate-900"
              >
                Where it stands
              </h3>

              <fieldset className="mt-4">
                <legend className="text-sm font-medium text-slate-800">
                  Status
                </legend>
                <div className="mt-1.5 grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {STATUSES.map((s) => (
                    <label key={s.value} className="relative cursor-pointer">
                      <input
                        type="radio"
                        name="status"
                        value={s.value}
                        checked={formData.status === s.value}
                        onChange={handleChange}
                        className="peer sr-only"
                      />
                      <span
                        className={`flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50 peer-checked:text-slate-900 peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-indigo-500 ${s.selected}`}
                      >
                        <span className={`h-2 w-2 rounded-full ${s.dot}`} />
                        {s.value}
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <div className="mt-5 max-w-xs">
                <Field id="appliedDate" label="Date applied">
                  <input
                    id="appliedDate"
                    name="appliedDate"
                    type="date"
                    max={getToday()}
                    value={formData.appliedDate}
                    onChange={handleChange}
                    className={`${inputBase} ${inputOk}`}
                  />
                </Field>
              </div>
            </section>

            <section
              aria-labelledby="notes-heading"
              className="border-t border-slate-100 pt-8"
            >
              <h3
                id="notes-heading"
                className="text-base font-semibold text-slate-900"
              >
                Notes
              </h3>

              <div className="mt-4">
                <Field
                  id="notes"
                  label="Anything worth remembering"
                  hint={`${formData.notes.length} of ${NOTES_LIMIT} characters`}
                >
                  <textarea
                    id="notes"
                    name="notes"
                    rows={4}
                    maxLength={NOTES_LIMIT}
                    placeholder="Recruiter name, referral, salary range, interview rounds…"
                    value={formData.notes}
                    onChange={handleChange}
                    aria-describedby="notes-msg"
                    className={`${inputBase} ${inputOk} resize-y`}
                  />
                </Field>
              </div>
            </section>

            <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-6 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={finish}
                className="rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Saving…" : "Save application"}
              </button>
            </div>
          </fieldset>
        </form>

        <aside className="hidden lg:block" aria-label="Application preview">
          <div className="sticky top-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-sm font-medium text-slate-500">
              How it will look
            </p>

            <div className="mt-4 flex items-start gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-slate-950 text-lg font-bold text-white">
                {formData.company.trim()[0]?.toUpperCase() || "?"}
              </div>
              <div className="min-w-0">
                <p className="truncate font-semibold text-slate-900">
                  {formData.role.trim() || "Job role"}
                </p>
                <p className="truncate text-sm text-slate-500">
                  {formData.company.trim() || "Company"}
                </p>
              </div>
            </div>

            <div className="mt-4">
              <StatusBadge status={formData.status} />
            </div>

            <dl className="mt-5 space-y-3 border-t border-slate-100 pt-5 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-slate-500">Location</dt>
                <dd className="truncate text-right font-medium text-slate-800">
                  {formData.location.trim() || "Not set"}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-slate-500">Type</dt>
                <dd className="font-medium text-slate-800">
                  {formData.jobType}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-slate-500">Applied</dt>
                <dd className="font-medium text-slate-800">
                  {formatDate(formData.appliedDate)}
                </dd>
              </div>
            </dl>
          </div>
        </aside>
      </div>
    </div>
  );
}

export default AddApplication;
