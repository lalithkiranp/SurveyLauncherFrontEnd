import { useState } from "react";
import axios from "../api/axios";
import Navbar from "../components/Navbar";

export default function CreateSurvey() {
  const [survey, setSurvey] = useState({
    title: "",
    description: "",
    questions: []
  });

  const addQuestion = () => {
    setSurvey({
      ...survey,
      questions: [...survey.questions, { questionText: "", type: "TEXT", options: [] }]
    });
  };

  const updateQuestion = (index, changes) => {
    const newQuestions = [...survey.questions];
    newQuestions[index] = { ...newQuestions[index], ...changes };
    setSurvey({ ...survey, questions: newQuestions });
  };

  const removeQuestion = (index) => {
    setSurvey({
      ...survey,
      questions: survey.questions.filter((_, questionIndex) => questionIndex !== index)
    });
  };

  const addOption = (questionIndex) => {
    const newQuestions = [...survey.questions];
    const question = { ...newQuestions[questionIndex] };
    question.options = [...(question.options || []), ""];
    newQuestions[questionIndex] = question;
    setSurvey({ ...survey, questions: newQuestions });
  };

  const updateOption = (questionIndex, optionIndex, value) => {
    const newQuestions = [...survey.questions];
    const question = { ...newQuestions[questionIndex] };
    question.options = [...(question.options || [])];
    question.options[optionIndex] = value;
    newQuestions[questionIndex] = question;
    setSurvey({ ...survey, questions: newQuestions });
  };

  const removeOption = (questionIndex, optionIndex) => {
    const newQuestions = [...survey.questions];
    const question = { ...newQuestions[questionIndex] };
    question.options = (question.options || []).filter((_, idx) => idx !== optionIndex);
    newQuestions[questionIndex] = question;
    setSurvey({ ...survey, questions: newQuestions });
  };

  const handleQuestionTypeChange = (questionIndex, type) => {
    const newQuestion = { type, questionText: survey.questions[questionIndex].questionText };
    if (type === "TEXT") {
      newQuestion.options = [];
    } else {
      newQuestion.options = survey.questions[questionIndex].options?.length ? [...survey.questions[questionIndex].options] : [""];
    }
    updateQuestion(questionIndex, newQuestion);
  };

  const handleSubmit = async () => {
    await axios.post("/admin/survey", survey);
    alert("Survey created");
  };

  return (
    <div className="min-h-screen bg-sky-50">
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <div className="rounded-4xl border border-sky-200/60 bg-white/95 p-8 shadow-2xl shadow-sky-200/30 backdrop-blur-sm">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <h2 className="text-3xl font-semibold text-slate-900">Create Survey</h2>
            <button
              onClick={addQuestion}
              className="inline-flex items-center rounded-full bg-linear-to-r from-sky-500 to-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-xl shadow-sky-500/20 transition duration-300 hover:shadow-sky-500/30"
            >
              Add Question
            </button>
          </div>

          <div className="mt-8 grid gap-4">
            <input
              className="rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
              placeholder="Title"
              value={survey.title}
              onChange={(e) => setSurvey({ ...survey, title: e.target.value })}
            />
            <textarea
              className="min-h-30 rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
              placeholder="Description"
              value={survey.description}
              onChange={(e) => setSurvey({ ...survey, description: e.target.value })}
            />
          </div>

          <div className="mt-8 space-y-5">
            {survey.questions.map((q, i) => (
              <div key={i} className="rounded-3xl border border-sky-200/60 bg-sky-50/80 p-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700">Question {i + 1}</label>
                    <input
                      className="mt-3 w-full rounded-3xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
                      placeholder="Question text"
                      value={q.questionText}
                      onChange={(e) => updateQuestion(i, { questionText: e.target.value })}
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => removeQuestion(i)}
                    className="rounded-full bg-rose-500 px-3 py-2 text-sm font-semibold text-white transition hover:bg-rose-600"
                  >
                    ×
                  </button>
                </div>

                <div className="mt-4 grid gap-3 sm:grid-cols-[1fr_200px] sm:items-center">
                  <div>
                    <label className="block text-sm font-medium text-slate-700">Question type</label>
                    <select
                      className="mt-2 w-full rounded-3xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
                      value={q.type}
                      onChange={(e) => handleQuestionTypeChange(i, e.target.value)}
                    >
                      <option value="TEXT">TEXT</option>
                      <option value="RADIO">RADIO</option>
                      <option value="CHECKBOX">CHECKBOX</option>
                    </select>
                  </div>
                </div>

                {(q.type === "RADIO" || q.type === "CHECKBOX") && (
                  <div className="mt-4 space-y-3 rounded-3xl border border-slate-200 bg-slate-100 p-4">
                    <div className="flex items-center justify-between gap-4">
                      <p className="text-sm font-medium text-slate-700">Options</p>
                      <button
                        type="button"
                        onClick={() => addOption(i)}
                        className="rounded-3xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-700"
                      >
                        Add option
                      </button>
                    </div>
                    {q.options?.length ? (
                      q.options.map((option, optionIndex) => (
                        <div key={optionIndex} className="flex items-center gap-3">
                          <input
                            className="flex-1 rounded-3xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
                            placeholder={`Option ${optionIndex + 1}`}
                            value={option}
                            onChange={(e) => updateOption(i, optionIndex, e.target.value)}
                          />
                          <button
                            type="button"
                            onClick={() => removeOption(i, optionIndex)}
                            className="rounded-full bg-rose-500 px-3 py-2 text-sm font-semibold text-white transition hover:bg-rose-600"
                          >
                            ×
                          </button>
                        </div>
                      ))
                    ) : (
                      <p className="text-sm text-slate-500">Add one or more options for this question.</p>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>

          <button
            onClick={handleSubmit}
            className="mt-8 rounded-3xl bg-indigo-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-indigo-600"
          >
            Create Survey
          </button>
        </div>
      </main>
    </div>
  );
}
