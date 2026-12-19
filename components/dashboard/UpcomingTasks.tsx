import { Clock, CheckCircle2 } from "lucide-react";

const tasks = [
  {
    subject: "Java Programming",
    task: "Complete inheritance exercises",
    time: "10:00 AM",
    color: "bg-indigo-100 text-indigo-600",
  },
  {
    subject: "Mathematics",
    task: "Practice integration problems",
    time: "12:00 PM",
    color: "bg-purple-100 text-purple-600",
  },
  {
    subject: "Digital Logic",
    task: "Revise K-map concepts",
    time: "03:00 PM",
    color: "bg-orange-100 text-orange-600",
  },
];

export default function UpcomingTasks() {
  return (
    <section className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
      <h2 className="text-lg font-bold text-gray-800">
        Upcoming Tasks
      </h2>

      <p className="text-sm text-gray-500 mb-6">
        Your planned study sessions
      </p>

      <div className="space-y-5">
        {tasks.map((task) => (
          <div key={task.task} className="flex gap-3 items-start">
            <div className={`p-2 rounded-lg ${task.color}`}>
              <CheckCircle2 size={20} />
            </div>

            <div className="flex-1">
              <h3 className="text-sm font-semibold text-gray-800">
                {task.task}
              </h3>

              <p className="text-xs text-gray-500 mt-1">
                {task.subject}
              </p>

              <p className="text-xs text-gray-400 mt-2 flex items-center gap-1">
                <Clock size={13} />
                {task.time}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}