
"use client";

import { useEffect, useState } from "react";
import { useSubjects } from "../context/SubjectContext";
import {
  BookOpen,
  CheckCircle,
  Clock,
  Target,
} from "lucide-react";

type Task = {
  id: number;
  title: string;
  subject: string;
  date: string;
  time: string;
  completed: boolean;
};

export default function ProgressPage() {
  const { subjects } = useSubjects();

  const [tasks, setTasks] = useState<Task[]>([]);

  useEffect(() => {
    const savedTasks = localStorage.getItem("studyTasks");

    if (savedTasks) {
      try {
        setTasks(JSON.parse(savedTasks));
      } catch {
        setTasks([]);
      }
    }
  }, []);

  const totalSubjects = subjects.length;

  const completedSubjects = subjects.filter(
    (subject) => subject.completed
  ).length;

  const pendingSubjects = totalSubjects - completedSubjects;

  const subjectProgress =
    totalSubjects === 0
      ? 0
      : Math.round((completedSubjects / totalSubjects) * 100);

  const completedTasks = tasks.filter(
    (task) => task.completed
  ).length;

  const taskProgress =
    tasks.length === 0
      ? 0
      : Math.round((completedTasks / tasks.length) * 100);

  const totalMinutes = subjects.reduce(
    (total, subject) => total + subject.duration,
    0
  );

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
      title: "Completed Subjects",
      value: completedSubjects,
      icon: CheckCircle,
      color: "bg-green-100 text-green-600",
    },
    {
      title: "Pending Subjects",
      value: pendingSubjects,
      icon: Clock,
      color: "bg-orange-100 text-orange-600",
    },
    {
      title: "Study Progress",
      value: `${subjectProgress}%`,
      icon: Target,
      color: "bg-purple-100 text-purple-600",
    },
  ];

  return (
    <main className="min-h-screen bg-gray-50 p-5 sm:p-8">

      {/* Heading */}
      <h1 className="text-3xl font-bold text-gray-800">
        My Progress 📊
      </h1>

      <p className="mb-8 mt-2 text-gray-500">
        Track your study achievements and monitor your learning.
      </p>

      {/* Statistics */}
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

      {/* Subject Progress */}
      <section className="mb-8 rounded-2xl bg-white p-6 shadow-sm">

        <h2 className="mb-2 text-lg font-bold text-gray-800">
          Subject Completion
        </h2>

        <p className="mb-6 text-sm text-gray-500">
          Track how many subjects you have completed.
        </p>

        <div className="mb-3 flex justify-between text-sm">
          <span className="font-medium text-gray-600">
            Overall Completion
          </span>

          <span className="font-bold text-blue-600">
            {subjectProgress}%
          </span>
        </div>

        <div className="h-3 w-full overflow-hidden rounded-full bg-gray-100">
          <div
            className="h-full rounded-full bg-blue-500 transition-all duration-500"
            style={{ width: `${subjectProgress}%` }}
          />
        </div>

        <p className="mt-3 text-sm text-gray-500">
          {completedSubjects} of {totalSubjects} subjects completed
        </p>

        <div className="mt-6 space-y-4">

          {subjects.length === 0 ? (
            <p className="text-sm text-gray-400">
              No subjects added yet.
            </p>
          ) : (
            subjects.map((subject) => (
              <div key={subject.id}>

                <div className="mb-2 flex justify-between">
                  <span className="text-sm font-medium text-gray-700">
                    {subject.name}
                  </span>

                  <span
                    className={`text-sm font-medium ${
                      subject.completed
                        ? "text-green-600"
                        : "text-orange-500"
                    }`}
                  >
                    {subject.completed ? "Completed" : "Pending"}
                  </span>
                </div>

                <div className="h-2 w-full rounded-full bg-gray-100">
                  <div
                    className={`h-2 rounded-full ${
                      subject.completed
                        ? "bg-green-500"
                        : "bg-blue-400"
                    }`}
                    style={{
                      width: subject.completed ? "100%" : "0%",
                    }}
                  />
                </div>

              </div>
            ))
          )}

        </div>
      </section>

      {/* Task Progress */}
      <section className="mb-8 rounded-2xl bg-white p-6 shadow-sm">

        <h2 className="mb-2 text-lg font-bold text-gray-800">
          Task Completion
        </h2>

        <p className="mb-6 text-sm text-gray-500">
          Monitor your completed and pending study tasks.
        </p>

        <div className="mb-3 flex justify-between text-sm">
          <span className="font-medium text-gray-600">
            Task Progress
          </span>

          <span className="font-bold text-purple-600">
            {taskProgress}%
          </span>
        </div>

        <div className="h-3 w-full overflow-hidden rounded-full bg-gray-100">
          <div
            className="h-full rounded-full bg-purple-500 transition-all duration-500"
            style={{ width: `${taskProgress}%` }}
          />
        </div>

        <div className="mt-4 flex justify-between text-sm text-gray-500">
          <span>Completed: {completedTasks}</span>
          <span>Pending: {tasks.length - completedTasks}</span>
        </div>

      </section>

      {/* Study Duration */}
      <section className="rounded-2xl bg-white p-6 shadow-sm">

        <h2 className="mb-3 text-lg font-bold text-gray-800">
          Total Study Duration
        </h2>

        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-blue-100 p-3 text-blue-600">
            <Clock size={25} />
          </div>

          <div>
            <p className="text-2xl font-bold text-gray-800">
              {hours}h {minutes}m
            </p>

            <p className="text-sm text-gray-500">
              Total planned study duration
            </p>
          </div>
        </div>

      </section>

    </main>
  );
}