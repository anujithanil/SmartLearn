import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../axios";

const initialQuestionState = {
  question: "",
  option_a: "",
  option_b: "",
  option_c: "",
  option_d: "",
  correct_option: "A"
};

function ManageQuiz() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [quiz, setQuiz] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [newQuestion, setNewQuestion] = useState(initialQuestionState);
  const [savingQuestionId, setSavingQuestionId] = useState(null);
  const [deletingQuestionId, setDeletingQuestionId] = useState(null);
  const [deletingQuiz, setDeletingQuiz] = useState(false);
  const [generatingQuestions, setGeneratingQuestions] = useState(false);

  useEffect(() => {fetchQuiz();}, [id]);

  const fetchQuiz = async () => {
    setLoading(true);
    setError("");

    try {
      const res = await api.get(`/quizzes/${id}/manage`);
      setQuiz(res.data.quiz);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load quiz.");
    } finally {
      setLoading(false);
    }
  };

  const updateQuestionField = (questionId, field, value) => {
    setQuiz((prev) => ({
      ...prev,
      questions: prev.questions.map((question) =>
        question.id === questionId
          ? { ...question, [field]: value }
          : question
      )
    }));
  };

  const handleSaveQuestion = async (questionId) => {
    if (!quiz) {
      return;
    }

    const question = quiz.questions.find((item) => item.id === questionId);
    if (!question) {
      return;
    }

    setSavingQuestionId(questionId);
    setError("");

    try {
      await api.put(`/quizzes/question/${questionId}`, {
        question: question.question,
        option_a: question.option_a,
        option_b: question.option_b,
        option_c: question.option_c,
        option_d: question.option_d,
        correct_option: question.correct_option
      });
      await fetchQuiz();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to update question.");
    } finally {
      setSavingQuestionId(null);
    }
  };

  const handleDeleteQuestion = async (questionId) => {
    if (!window.confirm("Delete this question? This cannot be undone.")) {
      return;
    }

    setDeletingQuestionId(questionId);
    setError("");

    try {
      await api.delete(`/quizzes/question/${questionId}`);
      await fetchQuiz();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to delete question.");
    } finally {
      setDeletingQuestionId(null);
    }
  };

  const handleAddQuestion = async () => {
    if (!newQuestion.question.trim()) {
      setError("Question text is required.");
      return;
    }

    setError("");

    try {
      await api.post(`/quizzes/${quiz.id}/questions`, newQuestion);
      setNewQuestion(initialQuestionState);
      await fetchQuiz();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to add question.");
    }
  };

  const handleDeleteQuiz = async () => {
    if (!window.confirm("Delete this quiz and all questions?")) {
      return;
    }

    setDeletingQuiz(true);
    setError("");

    try {
      await api.delete(`/quizzes/quiz/${quiz.id}`);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to delete quiz.");
    } finally {
      setDeletingQuiz(false);
    }
  };

  const handleGenerateQuestions = async () => {
    if (!quiz) {
      return;
    }

    setGeneratingQuestions(true);
    setError("");

    try {
      const res = await api.post(`/quizzes/${id}/generate/questions`);
      if (res.data?.success) {
        await fetchQuiz();
      } else {
        setError(res.data?.message || "Failed to generate questions.");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Failed to generate questions.");
    } finally {
      setGeneratingQuestions(false);
    }
  };

  if (loading) {
    return <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(176,237,249,0.35),_transparent_45%),linear-gradient(135deg,_#f8fdff_0%,_#eef9fc_100%)] p-10 text-[#5b8092]">Loading quiz manager...</div>;
  }

  if (error) {
    return (
      <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(176,237,249,0.35),_transparent_45%),linear-gradient(135deg,_#f8fdff_0%,_#eef9fc_100%)] p-10">
        <div className="mx-auto max-w-4xl rounded-[24px] border border-[#B0EDF9]/80 bg-white/90 p-8 shadow-[0_16px_40px_-24px_rgba(4,52,76,0.35)]">
          <h1 className="mb-4 text-2xl font-semibold text-[#04344C]">Manage Quiz</h1>
          <p className="text-red-600">{error}</p>
          <button
            className="mt-6 rounded-lg bg-[#04344C] px-5 py-2 text-white transition hover:bg-[#0a5876]"
            onClick={() => fetchQuiz()}
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  if (!quiz) {
    return <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(176,237,249,0.35),_transparent_45%),linear-gradient(135deg,_#f8fdff_0%,_#eef9fc_100%)] p-10 text-[#5b8092]">Quiz not found.</div>;
  }

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(176,237,249,0.35),_transparent_45%),linear-gradient(135deg,_#f8fdff_0%,_#eef9fc_100%)] py-10">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight text-[#04344C]">Manage Quiz</h1>
            <p className="mt-1 text-sm text-[#5b8092]">
              Quiz contains {quiz.questions.length} questions.
            </p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => navigate(-1)}
              className="rounded-lg border border-[#B0EDF9] bg-white px-4 py-2 text-[#04344C] transition hover:bg-[#f7fcfe]"
            >
              Back
            </button>
            <button
              onClick={handleGenerateQuestions}
              disabled={generatingQuestions}
              className="rounded-lg bg-[#04344C] px-6 py-3 text-white transition hover:bg-[#0a5876] disabled:cursor-not-allowed disabled:bg-[#8fcfd9]"
            >
              {generatingQuestions ? "Generating..." : "Generate"}
            </button>
            <button
              disabled={quiz.locked || deletingQuiz}
              onClick={handleDeleteQuiz}
              className="rounded-lg bg-red-600 px-4 py-2 text-white hover:bg-red-700 disabled:cursor-not-allowed disabled:bg-red-300"
            >
              {deletingQuiz ? "Deleting..." : "Delete Quiz"}
            </button>
          </div>
        </div>

        {quiz.locked && (
          <div className="mb-6 rounded-xl border border-[#B0EDF9] bg-[#f2fcff] p-4 text-[#04344C]">
            This quiz is locked because at least one student has submitted it. Editing is disabled.
          </div>
        )}

        <div className="space-y-6">
          {quiz.questions.map((question, index) => (
            <div key={question.id} className="rounded-[24px] border border-[#B0EDF9]/80 bg-white/90 p-6 shadow-[0_16px_40px_-24px_rgba(4,52,76,0.35)]">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h2 className="text-xl font-semibold">Question {index + 1}</h2>
                </div>
                <div className="flex gap-2">
                  <button
                    disabled={quiz.locked}
                    onClick={() => handleSaveQuestion(question.id)}
                    className="rounded-lg bg-[#04344C] px-4 py-2 text-white transition hover:bg-[#0a5876] disabled:cursor-not-allowed disabled:bg-[#8fcfd9]"
                  >
                    {savingQuestionId === question.id ? "Saving..." : "Save"}
                  </button>
                  <button
                    disabled={quiz.locked}
                    onClick={() => handleDeleteQuestion(question.id)}
                    className="rounded-lg bg-[#0d607a] px-4 py-2 text-white transition hover:bg-[#0b4f61] disabled:cursor-not-allowed disabled:bg-slate-300"
                  >
                    {deletingQuestionId === question.id ? "Deleting..." : "Delete"}
                  </button>
                </div>
              </div>

              <div className="mt-5 grid gap-4 lg:grid-cols-2">
                <div>
                  <label className="block text-sm font-medium text-slate-700">Question text</label>
                  <textarea
                    value={question.question}
                    onChange={(event) => updateQuestionField(question.id, "question", event.target.value)}
                    disabled={quiz.locked}
                    className="mt-2 w-full rounded-xl border border-slate-300 p-3 text-sm shadow-sm focus:border-indigo-500 focus:outline-none"
                    rows={3}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700">Correct option</label>
                  <select
                    value={question.correct_option}
                    disabled={quiz.locked}
                    onChange={(event) => updateQuestionField(question.id, "correct_option", event.target.value)}
                    className="mt-2 w-full rounded-xl border border-slate-300 p-3 text-sm shadow-sm focus:border-indigo-500 focus:outline-none"
                  >
                    <option value="A">A</option>
                    <option value="B">B</option>
                    <option value="C">C</option>
                    <option value="D">D</option>
                  </select>
                </div>
              </div>

              <div className="mt-5 grid gap-4 lg:grid-cols-2">
                <div>
                  <label className="block text-sm font-medium text-slate-700">Option A</label>
                  <input
                    type="text"
                    value={question.option_a}
                    disabled={quiz.locked}
                    onChange={(event) => updateQuestionField(question.id, "option_a", event.target.value)}
                    className="mt-2 w-full rounded-xl border border-slate-300 p-3 text-sm shadow-sm focus:border-indigo-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700">Option B</label>
                  <input
                    type="text"
                    value={question.option_b}
                    disabled={quiz.locked}
                    onChange={(event) => updateQuestionField(question.id, "option_b", event.target.value)}
                    className="mt-2 w-full rounded-xl border border-slate-300 p-3 text-sm shadow-sm focus:border-indigo-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700">Option C</label>
                  <input
                    type="text"
                    value={question.option_c}
                    disabled={quiz.locked}
                    onChange={(event) => updateQuestionField(question.id, "option_c", event.target.value)}
                    className="mt-2 w-full rounded-xl border border-slate-300 p-3 text-sm shadow-sm focus:border-indigo-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700">Option D</label>
                  <input
                    type="text"
                    value={question.option_d}
                    disabled={quiz.locked}
                    onChange={(event) => updateQuestionField(question.id, "option_d", event.target.value)}
                    className="mt-2 w-full rounded-xl border border-slate-300 p-3 text-sm shadow-sm focus:border-indigo-500 focus:outline-none"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 rounded-[24px] border border-[#B0EDF9]/80 bg-white/90 p-6 shadow-[0_16px_40px_-24px_rgba(4,52,76,0.35)]">
          <h2 className="text-2xl font-semibold text-[#04344C]">Add a new question</h2>
          <div className="mt-5 grid gap-4 lg:grid-cols-2">
            <div className="lg:col-span-2">
              <label className="block text-sm font-medium text-slate-700">Question text</label>
              <textarea
                value={newQuestion.question}
                onChange={(event) => setNewQuestion((prev) => ({ ...prev, question: event.target.value }))}
                className="mt-2 w-full rounded-xl border border-slate-300 p-3 text-sm shadow-sm focus:border-indigo-500 focus:outline-none"
                rows={3}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700">Option A</label>
              <input
                type="text"
                value={newQuestion.option_a}
                onChange={(event) => setNewQuestion((prev) => ({ ...prev, option_a: event.target.value }))}
                className="mt-2 w-full rounded-xl border border-slate-300 p-3 text-sm shadow-sm focus:border-indigo-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700">Option B</label>
              <input
                type="text"
                value={newQuestion.option_b}
                onChange={(event) => setNewQuestion((prev) => ({ ...prev, option_b: event.target.value }))}
                className="mt-2 w-full rounded-xl border border-slate-300 p-3 text-sm shadow-sm focus:border-indigo-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700">Option C</label>
              <input
                type="text"
                value={newQuestion.option_c}
                onChange={(event) => setNewQuestion((prev) => ({ ...prev, option_c: event.target.value }))}
                className="mt-2 w-full rounded-xl border border-slate-300 p-3 text-sm shadow-sm focus:border-indigo-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700">Option D</label>
              <input
                type="text"
                value={newQuestion.option_d}
                onChange={(event) => setNewQuestion((prev) => ({ ...prev, option_d: event.target.value }))}
                className="mt-2 w-full rounded-xl border border-slate-300 p-3 text-sm shadow-sm focus:border-indigo-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700">Correct option</label>
              <select
                value={newQuestion.correct_option}
                onChange={(event) => setNewQuestion((prev) => ({ ...prev, correct_option: event.target.value }))}
                className="mt-2 w-full rounded-xl border border-slate-300 p-3 text-sm shadow-sm focus:border-indigo-500 focus:outline-none"
              >
                <option value="A">A</option>
                <option value="B">B</option>
                <option value="C">C</option>
                <option value="D">D</option>
              </select>
            </div>
          </div>
          <div className="mt-5 flex gap-3">
            <button onClick={handleAddQuestion} className="rounded-lg bg-[#04344C] px-6 py-3 text-white hover:bg-[#0a5876]">
              Add Question
            </button>
            
            <button
              type="button"
              onClick={() => setNewQuestion(initialQuestionState)}
              className="rounded-lg border border-[#B0EDF9] bg-white px-6 py-3 text-[#04344C] hover:bg-[#f7fcfe]"
            >
              Reset
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ManageQuiz;
