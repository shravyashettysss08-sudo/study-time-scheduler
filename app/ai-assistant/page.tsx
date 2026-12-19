"use client";

import { useState } from "react";
import { useSubjects } from "../context/SubjectContext";
import {
  Sparkles,
  Clock,
  CalendarDays,
  BookOpen,
  Brain,
} from "lucide-react";

export default function AIAssistantPage() {
  const { subjects } = useSubjects();

  const [hours, setHours] = useState("3");
  const [examDate, setExamDate] = useState("");
  const [difficultSubject, setDifficultSubject] = useState("");
  const [goal, setGoal] = useState("");

  const [plan, setPlan] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function generatePlan() {
    if (!examDate || !goal.trim()) {
      setError("Please enter your exam date and study goal.");
      return;
    }

    if (subjects.length === 0) {
      setError("Please add subjects before generating a study plan.");
      return;
    }

    setLoading(true);
    setError("");
    setPlan("");

    try {
      const response = await fetch("/api/study-plan", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          subjects: subjects.map((subject) => ({
            name: subject.name,
            duration: subject.duration,
            completed: subject.completed,
          })),
          hours,
          examDate,
          difficultSubject,
          goal,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to generate study plan.");
      }

      setPlan(data.plan);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-gray-50 p-5 sm:p-8">

      {/* Heading */}
      <div className="mb-8">
        <div className="mb-3 flex items-center gap-3">
          <div className="rounded-xl bg-indigo-100 p-3 text-indigo-600">
            <Sparkles size={26} />
          </div>

          <h1 className="text-3xl font-bold text-gray-800">
            AI Study Assistant
          </h1>
        </div>

        <p className="text-gray-500">
          Let AI create a personalised study plan for you.
        </p>
      </div>

      {/* AI Information */}
      <div className="mb-8 rounded-2xl bg-indigo-600 p-6 text-white">

        <div className="flex items-center gap-3">
          <Brain size={28} />

          <h2 className="text-xl font-bold">
            Study Smarter with AI
          </h2>
        </div>

        <p className="mt-3 text-sm leading-6 text-indigo-100">
          Enter your study preferences and let AI suggest a
          structured study schedule based on your subjects,
          available time and academic goals.
        </p>

      </div>

      {/* Input Form */}
      <section className="mb-8 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">

        <h2 className="mb-6 text-lg font-bold text-gray-800">
          Your Study Preferences
        </h2>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

          {/* Subjects */}
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Your Subjects
            </label>

            <div className="rounded-xl border border-gray-200 bg-gray-50 p-3">
              {subjects.length === 0 ? (
                <p className="text-sm text-gray-500">
                  No subjects added yet.
                </p>
              ) : (
                subjects.map((subject) => (
                  <p key={subject.id} className="mb-1 text-sm text-gray-700">
                    • {subject.name}
                  </p>
                ))
              )}
            </div>
          </div>

          {/* Available Hours */}
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Available Study Hours Per Day
            </label>

            <select
              value={hours}
              onChange={(e) => setHours(e.target.value)}
              className="w-full rounded-xl border border-gray-200 p-3 text-gray-800 outline-none focus:border-indigo-500"
            >
              <option value="1">1 hour</option>
              <option value="2">2 hours</option>
              <option value="3">3 hours</option>
              <option value="4">4 hours</option>
              <option value="5">5 hours</option>
              <option value="6">6 hours</option>
            </select>
          </div>

          {/* Exam Date */}
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Upcoming Exam Date
            </label>

            <input
              type="date"
              value={examDate}
              min={new Date().toLocaleDateString("en-CA")}
              onChange={(e) => setExamDate(e.target.value)}
              className="w-full rounded-xl border border-gray-200 p-3 text-gray-800 outline-none focus:border-indigo-500"
            />
          </div>

          {/* Difficult Subject */}
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Subject You Find Difficult
            </label>

            <select
              value={difficultSubject}
              onChange={(e) => setDifficultSubject(e.target.value)}
              className="w-full rounded-xl border border-gray-200 p-3 text-gray-800 outline-none focus:border-indigo-500"
            >
              <option value="">Select a subject</option>

              {subjects.map((subject) => (
                <option key={subject.id} value={subject.name}>
                  {subject.name}
                </option>
              ))}
            </select>
          </div>

        </div>

        {/* Study Goal */}
        <div className="mt-5">
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Your Study Goal
          </label>

          <textarea
            value={goal}
            onChange={(e) => setGoal(e.target.value)}
            placeholder="Example: Complete all subjects and prepare for my upcoming exams."
            rows={3}
            className="w-full rounded-xl border border-gray-200 p-3 text-gray-800 outline-none focus:border-indigo-500"
          />
        </div>

        {/* Generate Button */}
        <button
          onClick={generatePlan}
          disabled={loading}
          className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-4 font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
        >
          <Sparkles size={20} />

          {loading ? "Generating Your Plan..." : "Generate AI Study Plan"}
        </button>

        {error && (
          <p className="mt-4 text-sm text-red-600">
            {error}
          </p>
        )}

      </section>

      {/* AI Generated Plan */}
      {plan && (
        <section className="rounded-2xl border border-indigo-100 bg-white p-6 shadow-sm">

          <div className="mb-5 flex items-center gap-3">
            <Sparkles className="text-indigo-600" size={25} />

            <h2 className="text-xl font-bold text-gray-800">
              Your Personalised Study Plan
            </h2>
          </div>

          <div className="whitespace-pre-wrap leading-7 text-gray-700">
            {plan}
          </div>

        </section>
      )}

    </main>
  );
}