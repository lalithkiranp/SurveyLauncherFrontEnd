import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "../api/axios";
import Navbar from "../components/Navbar";

export default function Surveys() {
  const [surveys, setSurveys] = useState([]);

  const fetchSurveys = () => {
    axios.get("/admin/surveys").then(res => setSurveys(res.data));
  };

  useEffect(() => {
    fetchSurveys();
  }, []);

  const isSurveyActive = (survey) => {
    const now = new Date();
    const start = survey.startDate ? new Date(survey.startDate) : null;
    const end = survey.endDate ? new Date(survey.endDate) : null;
    if (!start || !end) return false;
    return now >= start && now <= end;
  };

  const launchSurvey = async (id) => {
    await axios.put(`/admin/survey/${id}/launch`, {
      startDate: new Date(),
      endDate: new Date(Date.now() + 86400000),
    });
    fetchSurveys();
  };

  const deleteSurvey = async (id) => {
    await axios.delete(`/admin/survey/${id}`);
    fetchSurveys();
  };

  const exportSurvey = (id) => {
    window.open(`http://localhost:8080/admin/survey/${id}/export`);
  };

  return (
    <div className="min-h-screen bg-sky-50">
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <div className="rounded-4xl border border-sky-200/60 bg-white/95 p-8 shadow-2xl shadow-sky-200/30 backdrop-blur-sm">
          <h2 className="text-3xl font-semibold text-slate-900">Surveys</h2>
          <p className="mt-2 text-slate-600">View all surveys, launch campaigns, and export results.</p>

          <div className="mt-8 space-y-5">
            {surveys.map((survey) => (
              <div key={survey.id} className="rounded-3xl border border-sky-200/60 bg-sky-50/80 p-6 shadow-sm">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h3 className="text-xl font-semibold text-slate-900">{survey.title}</h3>
                    <p className="mt-2 text-slate-600">{survey.description}</p>
                    <p className="mt-3 text-sm text-slate-500">Active: {isSurveyActive(survey) ? "Yes" : "No"}</p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => launchSurvey(survey.id)}
                      className="rounded-full bg-linear-to-r from-sky-500 to-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-xl shadow-sky-500/20 transition duration-300 hover:shadow-sky-500/30"
                    >
                      Launch
                    </button>
                    <button
                      onClick={() => deleteSurvey(survey.id)}
                      className="rounded-3xl bg-rose-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-rose-600"
                    >
                      Delete
                    </button>
                    <button
                      onClick={() => exportSurvey(survey.id)}
                      className="rounded-3xl bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-200"
                    >
                      Export
                    </button>
                    <Link
                      to={`/stats/${survey.id}`}
                      className="rounded-3xl bg-indigo-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-600"
                    >
                      Stats
                    </Link>
                  </div>
                </div>
              </div>
            ))}
            {surveys.length === 0 && (
              <div className="rounded-3xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center text-slate-500">
                No surveys found yet.
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
