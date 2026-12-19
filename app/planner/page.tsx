"use client";

import { useEffect, useState } from "react";
import { useSubjects } from "../context/SubjectContext";
import { CalendarDays, Clock, Plus, Trash2, CheckCircle2 } from "lucide-react";

type Task = {
  id: number;
  title: string;
  subject: string;
  date: string;
  time: string;
  completed: boolean;
};

export default function PlannerPage() {
  const { subjects } = useSubjects();

  const [tasks, setTasks] = useState<Task[]>([]);
  const [loaded, setLoaded] = useState(false);

  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  // Load saved tasks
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

  // Save tasks
  useEffect(() => {
    if (loaded) {
      localStorage.setItem("studyTasks", JSON.stringify(tasks));
    }
  }, [tasks, loaded]);

  // Add task
  function addTask() {
    if (!title.trim() || !subject || !date || !time) {
      alert("Please fill in all the fields!");
      return;
    }

    const newTask: Task = {
      id: Date.now(),
      title: title.trim(),
      subject,
      date,
      time,
      completed: false,
    };

    setTasks((previous) => [...previous, newTask]);

    setTitle("");
    setSubject("");
    setDate("");
    setTime("");
  }

  // Complete task
  function toggleTask(id: number) {
    setTasks((previous) =>
      previous.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  }

  // Delete task
  function deleteTask(id: number) {
    setTasks((previous) =>
      previous.filter((task) => task.id !== id)
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 p-5 sm:p-8">

      <h1 className="text-3xl font-bold text-gray-800">
        Study Planner 📅
      </h1>

      <p className="mb-8 mt-2 text-gray-500">
        Plan your study sessions and stay organised.
      </p>

      {/* Add Task */}
      <section className="mb-8 rounded-2xl bg-white p-6 shadow-sm">

        <h2 className="mb-5 text-lg font-bold text-gray-800">
          Create Study Task
        </h2>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

          <input
            type="text"
            placeholder="Enter task name"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="rounded-xl border border-gray-200 p-3 text-gray-800"
          />

          <select
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="rounded-xl border border-gray-200 p-3 text-gray-800"
          >
            <option value="">Select Subject</option>

            {subjects.map((item) => (
              <option key={item.id} value={item.name}>
                {item.name}
              </option>
            ))}
          </select>

          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="rounded-xl border border-gray-200 p-3 text-gray-800"
          />

          <input
            type="time"
            value={time}
            onChange={(e) => setTime(e.target.value)}
            className="rounded-xl border border-gray-200 p-3 text-gray-800"
          />

        </div>

        <button
          onClick={addTask}
          className="mt-5 flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white hover:bg-indigo-700"
        >
          <Plus size={18} />
          Add Study Task
        </button>

      </section>

      {/* Task List */}
      <section className="rounded-2xl bg-white p-6 shadow-sm">

        <h2 className="mb-6 text-lg font-bold text-gray-800">
          Your Study Tasks ({tasks.length})
        </h2>

        {!loaded ? (
          <p className="py-8 text-center text-gray-500">
            Loading tasks...
          </p>
        ) : tasks.length === 0 ? (

          <p className="py-8 text-center text-gray-500">
            No tasks planned yet. Create your first study task!
          </p>

        ) : (

          <div className="space-y-4">

            {tasks.map((task) => (

              <div
                key={task.id}
                className="flex flex-col justify-between gap-4 rounded-xl border border-gray-100 p-4 sm:flex-row sm:items-center"
              >

                <div className="flex items-start gap-3">

                  <button
                    onClick={() => toggleTask(task.id)}
                    className="mt-1 text-indigo-600"
                    aria-label="Toggle task completion"
                  >
                    <CheckCircle2
                      size={22}
                      fill={task.completed ? "currentColor" : "none"}
                    />
                  </button>

                  <div>
                    <h3 className={`font-semibold ${
                      task.completed
                        ? "text-gray-400 line-through"
                        : "text-gray-800"
                    }`}>
                      {task.title}
                    </h3>

                    <p className="mt-1 text-sm text-gray-500">
                      {task.subject}
                    </p>

                    <div className="mt-2 flex flex-wrap gap-4 text-xs text-gray-400">

                      <span className="flex items-center gap-1">
                        <CalendarDays size={14} />
                        {task.date}
                      </span>

                      <span className="flex items-center gap-1">
                        <Clock size={14} />
                        {task.time}
                      </span>

                    </div>
                  </div>

                </div>

                <button
                  onClick={() => deleteTask(task.id)}
                  className="self-end text-red-500 hover:text-red-700 sm:self-center"
                  aria-label="Delete task"
                >
                  <Trash2 size={19} />
                </button>

              </div>

            ))}

          </div>

        )}

      </section>

    </main>
  );
}