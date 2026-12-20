 
 
import { useState } from "react";
import API from "../services/api";

function AddApplication({ onSuccess }) {
  const [formData, setFormData] = useState({
    company: "",
    role: "",
    location: "",
    jobType: "Full-time",
    status: "Applied",
    appliedDate: new Date().toISOString().split("T")[0],
    jobLink: "",
    notes: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!formData.company.trim() || !formData.role.trim()) {
      setError("Company name and job role are required.");
      return;
    }

    try {
      setLoading(true);

      await API.post("/applications", {
        ...formData,
        company: formData.company.trim(),
        role: formData.role.trim(),
      });

      setSuccess("Application saved successfully!");

      setTimeout(() => {
        onSuccess();
      }, 700);
    } catch (err) {
      console.error(err);
      setError(
        err.response?.data?.message ||
          "Unable to save application. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-100";

  const labelClass = "text-sm font-semibold text-slate-700";

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="mb-8 border-b border-slate-100 pb-6">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-2xl text-indigo-600">
            +
          </div>

          <h2 className="text-xl font-bold text-slate-900">
            New Job Application
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Enter the details below to keep your job search organized.
          </p>
        </div>

        {error && (
          <div
            role="alert"
            className="mb-6 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700"
          >
            {error}
          </div>
        )}

        {success && (
          <div
            role="status"
            className="mb-6 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700"
          >
            {success}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-8">
          <section>
            <h3 className="mb-5 text-sm font-bold uppercase tracking-wider text-slate-400">
              Company Information
            </h3>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="company" className={labelClass}>
                  Company Name <span className="text-rose-500">*</span>
                </label>

                <input
                  id="company"
                  name="company"
                  type="text"
                  placeholder="e.g. Google"
                  value={formData.company}
                  onChange={handleChange}
                  required
                  maxLength={100}
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="role" className={labelClass}>
                  Job Role <span className="text-rose-500">*</span>
                </label>

                <input
                  id="role"
                  name="role"
                  type="text"
                  placeholder="e.g. Software Developer"
                  value={formData.role}
                  onChange={handleChange}
                  required
                  maxLength={100}
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="location" className={labelClass}>
                  Location
                </label>

                <input
                  id="location"
                  name="location"
                  type="text"
                  placeholder="e.g. Pune, Maharashtra"
                  value={formData.location}
                  onChange={handleChange}
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="jobType" className={labelClass}>
                  Employment Type
                </label>

                <select
                  id="jobType"
                  name="jobType"
                  value={formData.jobType}
                  onChange={handleChange}
                  className={inputClass}
                >
                  <option value="Internship">Internship</option>
                  <option value="Full-time">Full-time</option>
                  <option value="Part-time">Part-time</option>
                  <option value="Contract">Contract</option>
                </select>
              </div>
            </div>
          </section>

          <section>
            <h3 className="mb-5 text-sm font-bold uppercase tracking-wider text-slate-400">
              Application Details
            </h3>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="status" className={labelClass}>
                  Application Status
                </label>

                <select
                  id="status"
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  className={inputClass}
                >
                  <option value="Applied">Applied</option>
                  <option value="Interview">Interview</option>
                  <option value="Offered">Offered</option>
                  <option value="Rejected">Rejected</option>
                </select>
              </div>

              <div>
                <label htmlFor="appliedDate" className={labelClass}>
                  Applied Date
                </label>

                <input
                  id="appliedDate"
                  name="appliedDate"
                  type="date"
                  value={formData.appliedDate}
                  onChange={handleChange}
                  className={inputClass}
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="jobLink" className={labelClass}>
                  Job Posting URL
                </label>

                <input
                  id="jobLink"
                  name="jobLink"
                  type="url"
                  placeholder="https://company.com/careers/job"
                  value={formData.jobLink}
                  onChange={handleChange}
                  className={inputClass}
                />
              </div>
            </div>
          </section>

          <section>
            <h3 className="mb-5 text-sm font-bold uppercase tracking-wider text-slate-400">
              Additional Notes
            </h3>

            <div>
              <label htmlFor="notes" className={labelClass}>
                Notes
              </label>

              <textarea
                id="notes"
                name="notes"
                rows="4"
                maxLength={1000}
                placeholder="Add interview details, recruiter information, or reminders..."
                value={formData.notes}
                onChange={handleChange}
                className={`${inputClass} resize-y`}
              />

              <p className="mt-2 text-right text-xs text-slate-400">
                {formData.notes.length}/1000 characters
              </p>
            </div>
          </section>

          <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-6 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={() => onSuccess()}
              disabled={loading}
              className="rounded-xl border border-slate-200 px-6 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 disabled:opacity-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={loading}
              className="rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-600/20 transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Saving Application..." : "Save Application"}
            </button>
          </div>
        </form>
      </div>

      <p className="text-center text-xs text-slate-400">
        Your application details are stored securely in your ApplyTrack database.
      </p>
    </div>
  );
}

export default AddApplication;
