 
import { useEffect, useState } from "react";
import {
  getDashboardStats,
  getApplications,
} from "../services/applicationService";

function Dashboard() {
  const [stats, setStats] = useState({
    total: 0,
    Applied: 0,
    Interview: 0,
    Offered: 0,
    Rejected: 0,
  });

  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [statsResponse, applicationsResponse] = await Promise.all([
          getDashboardStats(),
          getApplications(),
        ]);

        setStats(statsResponse.data);
        setApplications(applicationsResponse.data.slice(0, 5));
      } catch (err) {
        console.error(err);
        setError("Unable to load dashboard data. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const cards = [
    {
      title: "Total Applications",
      value: stats.total,
      icon: "↗",
      color: "bg-indigo-50 text-indigo-600",
    },
    {
      title: "Applied",
      value: stats.Applied,
      icon: "↗",
      color: "bg-blue-50 text-blue-600",
    },
    {
      title: "Interviews",
      value: stats.Interview,
      icon: "◎",
      color: "bg-amber-50 text-amber-600",
    },
    {
      title: "Offers",
      value: stats.Offered,
      icon: "✓",
      color: "bg-emerald-50 text-emerald-600",
    },
    {
      title: "Rejected",
      value: stats.Rejected,
      icon: "×",
      color: "bg-rose-50 text-rose-600",
    },
  ];

  const statusStyles = {
    Applied: "bg-blue-50 text-blue-700",
    Interview: "bg-amber-50 text-amber-700",
    Offered: "bg-emerald-50 text-emerald-700",
    Rejected: "bg-rose-50 text-rose-700",
  };

  if (loading) {
    return (
      <div className="py-20 text-center text-sm text-slate-500">
        Loading dashboard...
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-xl border border-rose-200 bg-rose-50 p-5 text-sm text-rose-700">
        {error}
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <section>
        <div className="mb-5">
          <h2 className="text-lg font-bold text-slate-900">
            Application Overview
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Here's a snapshot of your job search activity.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-5">
          {cards.map((card) => (
            <div
              key={card.title}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-slate-500">
                  {card.title}
                </p>
                <span
                  className={`flex h-9 w-9 items-center justify-center rounded-xl text-lg font-bold ${card.color}`}
                >
                  {card.icon}
                </span>
              </div>

              <h3 className="mt-5 text-3xl font-bold tracking-tight text-slate-900">
                {card.value}
              </h3>
              <p className="mt-1 text-xs text-slate-400">
                Current application count
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-col justify-between gap-3 border-b border-slate-100 px-6 py-5 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-bold text-slate-900">
              Recent Applications
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Your latest job opportunities.
            </p>
          </div>

          <span className="w-fit rounded-lg bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-600">
            Latest 5 records
          </span>
        </div>

        {applications.length === 0 ? (
          <div className="px-6 py-12 text-center">
            <p className="font-medium text-slate-700">
              No applications yet
            </p>
            <p className="mt-1 text-sm text-slate-500">
              Add your first application to get started.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[650px] text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
                <tr>
                  <th className="px-6 py-4 font-semibold">Company</th>
                  <th className="px-6 py-4 font-semibold">Position</th>
                  <th className="px-6 py-4 font-semibold">Date</th>
                  <th className="px-6 py-4 font-semibold">Status</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {applications.map((application) => (
                  <tr key={application._id} className="hover:bg-slate-50">
                    <td className="px-6 py-4 font-semibold text-slate-800">
                      {application.company}
                    </td>
                    <td className="px-6 py-4 text-slate-600">
                      {application.role}
                    </td>
                    <td className="px-6 py-4 text-slate-500">
                      {new Date(
                        application.appliedDate
                      ).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          statusStyles[application.status] ||
                          "bg-slate-100 text-slate-600"
                        }`}
                      >
                        {application.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}

export default Dashboard;
