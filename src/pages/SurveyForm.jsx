import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "../api/axios";

export default function SurveyForm() {
  const { id } = useParams();
  const [survey, setSurvey] = useState(null);
  const [answers, setAnswers] = useState({});
  const [user, setUser] = useState({ name: "", email: "" });

  useEffect(() => {
    axios.get(`/survey/${id}`).then(res => setSurvey(res.data));
  }, [id]);

  const handleAnswerChange = (questionId, value) => {
    setAnswers({ ...answers, [questionId]: value });
  };

  const handleCheckboxChange = (questionId, optionValue, checked) => {
    const current = Array.isArray(answers[questionId]) ? [...answers[questionId]] : [];
    const next = checked
      ? [...current, optionValue]
      : current.filter((item) => item !== optionValue);
    setAnswers({ ...answers, [questionId]: next });
  };

  const handleSubmit = async () => {
    const payload = {
      userName: user.name,
      userEmail: user.email,
      answers: survey.questions.map((q) => ({
        questionId: q.id,
        answer: answers[q.id] ?? (q.type === "CHECKBOX" ? [] : "")
      }))
    };

    await axios.post(`/survey/${id}/submit`, payload);
    alert("Submitted successfully!");
  };

  if (!survey) {
    return (
      <main className="min-h-screen bg-sky-50 px-4 py-10 sm:px-6">
        <div className="mx-auto max-w-4xl rounded-4xl border border-sky-200/60 bg-white/95 p-8 shadow-2xl shadow-sky-200/30 backdrop-blur-sm">
          <h2 className="text-2xl font-semibold text-slate-900">Loading survey…</h2>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-sky-50 px-4 py-10 sm:px-6">
      <div className="mx-auto max-w-4xl rounded-4xl border border-sky-200/60 bg-white/95 p-8 shadow-2xl shadow-sky-200/30 backdrop-blur-sm">
        <h1 className="text-3xl font-semibold text-slate-900">{survey.title}</h1>
        <p className="mt-2 text-slate-600">{survey.description || "Please answer the questions below."}</p>

        <div className="mt-8 grid gap-4">
          <input
            className="rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
            placeholder="Name"
            value={user.name}
            onChange={(e) => setUser({ ...user, name: e.target.value })}
          />
          <input
            className="rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
            placeholder="Email"
            value={user.email}
            onChange={(e) => setUser({ ...user, email: e.target.value })}
          />
        </div>

        <div className="mt-8 space-y-6">
          {survey.questions.map((q) => (
            <div key={q.id} className="rounded-3xl border border-sky-200/60 bg-sky-50/80 p-5">
              <p className="text-sm font-semibold text-slate-900">{q.questionText}</p>

              {q.type === "RADIO" && q.options?.length ? (
                <div className="mt-3 space-y-3">
                  {q.options.map((option, optionIndex) => (
                    <label key={optionIndex} className="flex cursor-pointer items-center gap-3 rounded-3xl border border-slate-200 bg-white px-4 py-3 transition hover:border-slate-300">
                      <input
                        type="radio"
                        name={`question-${q.id}`}
                        value={option}
                        checked={answers[q.id] === option}
                        onChange={(e) => handleAnswerChange(q.id, e.target.value)}
                        className="h-4 w-4 text-slate-900"
                      />
                      <span className="text-slate-900">{option || `Option ${optionIndex + 1}`}</span>
                    </label>
                  ))}
                </div>
              ) : q.type === "CHECKBOX" && q.options?.length ? (
                <div className="mt-3 space-y-3">
                  {q.options.map((option, optionIndex) => (
                    <label key={optionIndex} className="flex cursor-pointer items-center gap-3 rounded-3xl border border-slate-200 bg-white px-4 py-3 transition hover:border-slate-300">
                      <input
                        type="checkbox"
                        value={option}
                        checked={Array.isArray(answers[q.id]) && answers[q.id].includes(option)}
                        onChange={(e) => handleCheckboxChange(q.id, option, e.target.checked)}
                        className="h-4 w-4 text-slate-900"
                      />
                      <span className="text-slate-900">{option || `Option ${optionIndex + 1}`}</span>
                    </label>
                  ))}
                </div>
              ) : (
                <textarea
                  className="mt-3 w-full rounded-3xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
                  placeholder="Your answer"
                  rows={4}
                  value={answers[q.id] || ""}
                  onChange={(e) => handleAnswerChange(q.id, e.target.value)}
                />
              )}
            </div>
          ))}
        </div>

        <button
          onClick={handleSubmit}
          className="mt-8 rounded-full bg-sky-600 px-6 py-3 text-sm font-semibold text-white shadow-xl shadow-sky-500/20 transition duration-300 hover:bg-sky-700"
        >
          Submit
        </button>
      </div>
    </main>
  );
}
