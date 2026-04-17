import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "../api/axios";
import Navbar from "../components/Navbar";

const PIE_COLORS = [
  "#38bdf8",
  "#6366f1",
  "#818cf8",
  "#7dd3fc",
  "#a78bfa",
  "#f472b6",
  "#60a5fa",
];

const polarToCartesian = (cx, cy, radius, angleInDegrees) => {
  const angleInRadians = ((angleInDegrees - 90) * Math.PI) / 180.0;
  return {
    x: cx + radius * Math.cos(angleInRadians),
    y: cy + radius * Math.sin(angleInRadians),
  };
};

const describeArc = (cx, cy, radius, startAngle, endAngle) => {
  const start = polarToCartesian(cx, cy, radius, endAngle);
  const end = polarToCartesian(cx, cy, radius, startAngle);
  const largeArcFlag = endAngle - startAngle <= 180 ? "0" : "1";

  return [
    `M ${start.x} ${start.y}`,
    `A ${radius} ${radius} 0 ${largeArcFlag} 0 ${end.x} ${end.y}`,
    `L ${cx} ${cy}`,
    "Z",
  ].join(" ");
};

export default function Stats() {
  const { id } = useParams();
  const [stats, setStats] = useState(null);

  useEffect(() => {
    axios.get(`/admin/survey/${id}/stats`).then((res) => setStats(res.data));
  }, [id]);

  const renderPieChart = (distribution) => {
    const entries = Object.entries(distribution || {}).filter(([, value]) => value > 0);
    if (!entries.length) {
      return <p className="text-sm text-slate-500">No distribution data available.</p>;
    }

    const total = entries.reduce((sum, [, value]) => sum + value, 0);
    let startAngle = 0;

    return (
      <svg viewBox="0 0 220 220" className="h-56 w-56 rounded-full bg-slate-950/5 p-2">
        {entries.map(([label, value], index) => {
          const sliceAngle = (value / total) * 360;
          const pathData = describeArc(110, 110, 100, startAngle, startAngle + sliceAngle);
          const color = PIE_COLORS[index % PIE_COLORS.length];
          startAngle += sliceAngle;
          return (
            <path key={label} d={pathData} fill={color} stroke="#ffffff" strokeWidth="3" />
          );
        })}
      </svg>
    );
  };

  const renderLegend = (distribution) => {
    const entries = Object.entries(distribution || {}).filter(([, value]) => value > 0);
    return (
      <div className="grid gap-3 sm:grid-cols-2">
        {entries.map(([key, value], index) => (
          <div key={key} className="flex items-center gap-3 rounded-3xl bg-white/90 px-4 py-3 shadow-sm">
            <span
              className="h-3 w-3 rounded-full"
              style={{ backgroundColor: PIE_COLORS[index % PIE_COLORS.length] }}
            />
            <div>
              <p className="text-sm font-semibold text-slate-900">{key}</p>
              <p className="text-sm text-slate-500">{value} responses</p>
            </div>
          </div>
        ))}
      </div>
    );
  };

  const renderTextResponses = (question) => {
    if (question.answers?.length) {
      return (
        <div className="space-y-3">
          {question.answers.slice(0, 6).map((answer, idx) => (
            <div key={idx} className="rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 shadow-sm">
              {answer}
            </div>
          ))}
          {question.answers.length > 6 && (
            <p className="text-sm text-slate-500">Showing first 6 responses out of {question.answers.length}.</p>
          )}
        </div>
      );
    }

    if (question.distribution && Object.keys(question.distribution).length) {
      return (
        <div className="space-y-3">
          {Object.entries(question.distribution).map(([value, count]) => (
            <div key={value} className="rounded-3xl bg-slate-50 p-4 shadow-sm">
              <div className="flex items-center justify-between gap-3 text-sm text-slate-700">
                <span>{value}</span>
                <span className="font-semibold text-slate-900">{count}</span>
              </div>
              <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-200">
                <div
                  className="h-full rounded-full bg-sky-500"
                  style={{ width: `${Math.min(100, Math.round((count / Math.max(1, Object.values(question.distribution).reduce((sum, value) => sum + value, 0))) * 100))}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      );
    }

    return <p className="text-sm text-slate-500">No text responses available yet.</p>;
  };

  if (!stats) {
    return (
      <div className="min-h-screen bg-slate-100">
        <Navbar />
        <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
          <div className="rounded-4xl border border-slate-200 bg-white/95 p-8 shadow-2xl shadow-slate-200/40 backdrop-blur-sm">
            <p className="text-slate-600">Loading statistics…</p>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-sky-50">
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <div className="rounded-4xl border border-sky-200/60 bg-white/95 p-8 shadow-2xl shadow-slate-200/40 backdrop-blur-sm">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-3xl font-semibold text-slate-900">Survey Stats</h2>
              <p className="mt-2 text-slate-600">Total responses: {stats.totalResponses}</p>
            </div>
            <div className="rounded-full bg-sky-50 px-4 py-2 text-sm font-semibold text-sky-700 shadow-sm">
              Survey ID {id}
            </div>
          </div>

          <div className="mt-8 space-y-6">
            {stats.questions.map((q, i) => {
              const type = q.type?.toUpperCase?.() || "TEXT";
              return (
                <div key={i} className="rounded-4xl border border-slate-200 bg-slate-50 p-6 shadow-sm">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <h4 className="text-lg font-semibold text-slate-900">{q.question}</h4>
                      <p className="mt-1 text-sm uppercase tracking-[0.24em] text-slate-500">{type} response</p>
                    </div>
                    {type !== "TEXT" && q.distribution && (
                      <div className="rounded-full bg-white/90 px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm">
                        {Object.values(q.distribution).reduce((sum, count) => sum + count, 0)} answers
                      </div>
                    )}
                  </div>

                  <div className="mt-6 grid gap-6 lg:grid-cols-[260px_1fr]">
                    {type !== "TEXT" ? (
                      <>
                        <div className="flex items-center justify-center rounded-4xl bg-white/90 p-4 shadow-sm">
                          {renderPieChart(q.distribution)}
                        </div>
                        <div className="space-y-3 rounded-4xl bg-white/90 p-4 shadow-sm">
                          <h5 className="text-sm font-semibold text-slate-900">Legend</h5>
                          {renderLegend(q.distribution)}
                        </div>
                      </>
                    ) : (
                      <div className="space-y-4 rounded-4xl bg-white/90 p-4 shadow-sm">
                        <h5 className="text-sm font-semibold text-slate-900">Text responses</h5>
                        {renderTextResponses(q)}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </main>
    </div>
  );
}
