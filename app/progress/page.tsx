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
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const savedTasks = localStorage.getItem("studyTasks");

    if (savedTasks) {
      try {
        setTasks(JSON.parse(savedTasks));
      } catch {
        setTasks([]);
      }
    }

    setLoaded(true);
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

        <p className="mb-6 text-sm text-gray-