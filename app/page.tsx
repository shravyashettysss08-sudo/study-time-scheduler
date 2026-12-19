"use client";

import { useState } from "react";
import { useSubjects } from "./context/SubjectContext";
import SubjectCard from "../components/SubjectCard";
import Sidebar from "../components/dashboard/Sidebar";
import Header from "../components/dashboard/Header";
import { BookOpen, Clock, CheckCircle, Target } from "lucide-react";

export default function Home() {
  const { subjects, setSubjects } = useSubjects();

  const [subjectName, setSubjectName] = useState("");
  const [duration, setDuration] = useState("30");

  function addSubject() {
    if (subjectName.trim() === "") {
      alert("Please enter a subject name!");
      return;
    }

    const newSubject = {
      id: Date.now(),
      name: subjectName.trim(),
      duration: Number(duration),
      completed: false,
    };

    setSubjects((previousSubjects) => [
      ...previousSubjects,
      newSubject,
    ]);

    setSubjectName("");
    setDuration("30");
  }

  function completeSubject(id: number) {
    setSubjects((previousSubjects) =>
      previousSubjects.map((subject) =>
        subject.id === id
          ? { ...subject, completed: !subject.completed }
          : subject
      )
    );
  }

  function deleteSubject(id: number) {
    setSubjects((previousSubjects) =>
      previousSubjects.filter((subject) => subject.id !== id)
    );
  }

  const totalSubjects = subjects.length;

  const totalMinutes = subjects.reduce(
    (total, subject) => total + subject.duration,
    0
  );

  const completedCount = subjects.filter(
    (subject) => subject.completed
  ).length;

  const progress =
    totalSubjects === 0
      ? 0
      : Math.round((completedCount / totalSubjects) * 100);

  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;

  const stats = [
    {
      title: "Total Subjects",
      value: totalSubjects,
      icon: BookOpen,
      color: "bg-blue-100 text-blue-600",
    },
    {
      title: "Study Time",
      value: `${hours}h ${minutes}m`,
      icon: Clock,
      color: "bg-purple-100 text-purple-600",
    },
    {
      title: "Completed",
      value: completedCount,
      icon: CheckCircle,
      color: "bg-green-100 text-green-600",
    },
    {
      title: "Progress",
      value: `${progress}%`,
      icon: Target,
      color: "bg-orange-100 text-orange-600",
    },
  ];

  return (
    <div className="flex min-h-screen bg-gray-50">

      {/* Sidebar */}
      <div className="hidden md:block">
        <Sidebar />
      </div>

      {/* Main Content */}
      <main className="flex-1 min-w-0">

        {/* Header */}
        <Header />

        <div className="p-5 sm:p-8">

          {/* Welcome Section */}
          <div className="mb-8">
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">
              Welcome to StudyFlow! 📚
            </h1>

            <p className="mt-2 text-gray-500">
              Organise your learning and make every study session count.
            </p>
          </div>

          {/* Dashboard Statistics */}
          <div className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">

            {stats.map((stat) => {
              const Icon = stat.icon;

              return (
                <div
                  key={stat.title}
                  className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm"
                >
                  <div className="flex items-center justify-between">

                    <div>
                      <p className="text-sm text-gray-500">
                        {stat.title}
                      </p>

                      <h2 className="mt-2 text-2xl font-bold text-gray-800">
                        {stat.value}
                      </h2>
                    </div>

                    <div className={`rounded-xl p-3 ${stat.color}`}>
                      <Icon size={23} />
                    </div>

                  </div>
                </div>
              );
            })}

          </div>

          {/* Progress Section */}
          <section className="mb-8 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">

            <div className="mb-4 flex justify-between">
              <div>
                <h2 className="text-lg font-bold text-gray-800">
                  Study Progress
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  Keep track of your completed subjects.
                </p>
              </div>

              <span className="font-bold text-indigo-600">
                {progress}%
              </span>
            </div>

            <div className="h-3 w-full overflow-hidden rounded-full bg-gray-100">
              <div
                className="h-full rounded-full bg-indigo-600 transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>

            <p className="mt-3 text-sm text-gray-500">
              {completedCount} out of {totalSubjects} subjects completed
            </p>

          </section>

          {/* Add Subject */}
          <section className="mb-8 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">

            <h2 className="mb-5 text-lg font-bold text-gray-800">
              Add a New Subject
            </h2>

            <div className="flex flex-col gap-4 sm:flex-row">

              <input
                type="text"
                placeholder="Enter subject name"
                value={subjectName}
                onChange={(event) =>
                  setSubjectName(event.target.value)
                }
                onKeyDown={(event) => {
                  if (event.key === "Enter") addSubject();
                }}
                className="flex-1 rounded-xl border border-gray-200 p-3 text-gray-800 outline-none focus:border-indigo-500"
              />

              <select
                value={duration}
                onChange={(event) =>
                  setDuration(event.target.value)
                }
                className="rounded-xl border border-gray-200 p-3 text-gray-800 outline-none"
              >
                <option value="15">15 minutes</option>
                <option value="30">30 minutes</option>
                <option value="45">45 minutes</option>
                <option value="60">1 hour</option>
                <option value="90">1 hour 30 minutes</option>
              </select>

              <button
                onClick={addSubject}
                className="rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white transition hover:bg-indigo-700"
              >
                + Add Subject
              </button>

            </div>
          </section>

          {/* Study Schedule */}
          <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">

            <h2 className="mb-2 text-lg font-bold text-gray-800">
              Today's Study Schedule
            </h2>

            <p className="mb-6 text-sm text-gray-500">
              Manage your subjects and track completion.
            </p>

            {subjects.length === 0 ? (

              <p className="py-8 text-center text-gray-500">
                No subjects added yet. Add your first subject!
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

          {/* Footer */}
          <p className="mt-8 text-center text-sm text-gray-400">
            Stay focused. Stay consistent. 💜
          </p>

        </div>
      </main>
    </div>
  );
}