import { Clock, ArrowRight } from "lucide-react";

const subjects = [
  { name: "Java Programming", progress: 75, color: "bg-indigo-500" },
  { name: "Mathematics", progress: 60, color: "bg-purple-500" },
  { name: "Data Structures", progress: 85, color: "bg-green-500" },
  { name: "Digital Logic", progress: 45, color: "bg-orange-500" },
];

export default function StudyOverview() {
  return (
    <section className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-lg font-bold text-gray-800">
            Subject Overview
          </h2>
          <p className="text-sm text-gray-500">
            Track your learning progress
          </p>
        </div>

        <button className="flex items-center gap-1 text-sm text-indigo-600">
          View all <ArrowRight size={16} />
        </button>
      </div>

      <div className="space-y-6">
        {subjects.map((subject) => (
          <div key={subject.name}>
            <div className="flex justify-between mb-2">
              <span className="text-sm font-medium text-gray-700">
                {subject.name}
              </span>

              <span className="text-sm text-gray-500">
                {subject.progress}%
              </span>
            </div>

            <div className="w-full bg-gray-100 rounded-full h-2">
              <div
                className={`${subject.color} h-2 rounded-full`}
                style={{ width: `${subject.progress}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}