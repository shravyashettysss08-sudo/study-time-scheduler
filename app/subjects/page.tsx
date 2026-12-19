"use client";

import { useState } from "react";
import { useSubjects } from "../context/SubjectContext";
import SubjectCard from "../../components/SubjectCard";
import { BookOpen, Plus } from "lucide-react";

export default function SubjectsPage() {
  const { subjects, setSubjects } = useSubjects();

  const [subjectName, setSubjectName] = useState("");
  const [duration, setDuration] = useState("30");

  function addSubject() {
    if (!subjectName.trim()) {
      alert("Please enter a subject name!");
      return;
    }

    const newSubject = {
      id: Date.now(),
      name: subjectName.trim(),
      duration: Number(duration),
      completed: false,
    };

    setSubjects((previous) => [...previous, newSubject]);

    setSubjectName("");
    setDuration("30");
  }

  function completeSubject(id: number) {
    setSubjects((previous) =>
      previous.map((subject) =>
        subject.id === id
          ? { ...subject, completed: !subject.completed }
          : subject
      )
    );
  }

  function deleteSubject(id: number) {
    setSubjects((previous) =>
      previous.filter((subject) => subject.id !== id)
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-5 sm:p-8">

      <h1 className="text-3xl font-bold text-gray-800">
        My Subjects 📚
      </h1>

      <p className="mt-2 mb-8 text-gray-500">
        Organise your subjects and manage your study goals.
      </p>

      {/* Add Subject */}
      <section className="mb-8 rounded-2xl bg-white p-6 shadow-sm">

        <h2 className="mb-5 text-lg font-bold text-gray-800">
          Add New Subject
        </h2>

        <div className="flex flex-col gap-4 sm:flex-row">

          <input
            type="text"
            placeholder="Enter subject name"
            value={subjectName}
            onChange={(e) => setSubjectName(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") addSubject();
            }}
            className="flex-1 rounded-xl border border-gray-200 p-3 text-gray-800 outline-none focus:border-indigo-500"
          />

          <select
            value={duration}
            onChange={(e) => setDuration(e.target.value)}
            className="rounded-xl border border-gray-200 p-3 text-gray-800"
          >
            <option value="15">15 minutes</option>
            <option value="30">30 minutes</option>
            <option value="45">45 minutes</option>
            <option value="60">1 hour</option>
            <option value="90">1 hour 30 minutes</option>
          </select>

          <button
            onClick={addSubject}
            className="flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white hover:bg-indigo-700"
          >
            <Plus size={18} />
            Add Subject
          </button>

        </div>
      </section>

      {/* Subject List */}
      <section className="rounded-2xl bg-white p-6 shadow-sm">

        <div className="mb-6 flex items-center gap-3">
          <BookOpen className="text-indigo-600" size={24} />

          <h2 className="text-lg font-bold text-gray-800">
            All Subjects ({subjects.length})
          </h2>
        </div>

        {subjects.length === 0 ? (

          <p className="py-10 text-center text-gray-500">
            No subjects added yet. Start by adding one!
          </p>

        ) : (

          <div className="space-y-4">
            {subjects.map((subject) => (
              <SubjectCard
                key={subject.id}
                subject={subject}
                onToggle={completeSubject}
                onDelete={deleteSubject}
              />
            ))}
          </div>

        )}

      </section>

    </div>
  );
}