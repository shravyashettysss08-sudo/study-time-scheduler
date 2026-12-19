import { BookOpen, Clock, CheckCircle, Target } from "lucide-react";

const stats = [
  {
    title: "Total Subjects",
    value: "6",
    icon: BookOpen,
    color: "bg-blue-100 text-blue-600",
  },
  {
    title: "Study Hours",
    value: "24 hrs",
    icon: Clock,
    color: "bg-purple-100 text-purple-600",
  },
  {
    title: "Completed Tasks",
    value: "12",
    icon: CheckCircle,
    color: "bg-green-100 text-green-600",
  },
  {
    title: "Weekly Progress",
    value: "75%",
    icon: Target,
    color: "bg-orange-100 text-orange-600",
  },
];

export default function StatsCards() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
      {stats.map((stat) => {
        const Icon = stat.icon;

        return (
          <div
            key={stat.title}
            className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm"
          >
            <div className="flex justify-between items-center">
              <div>
                <p className="text-sm text-gray-500">
                  {stat.title}
                </p>

                <h3 className="text-2xl font-bold text-gray-800 mt-2">
                  {stat.value}
                </h3>
              </div>

              <div className={`p-3 rounded-xl ${stat.color}`}>
                <Icon size={23} />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}