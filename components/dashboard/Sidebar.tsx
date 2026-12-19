"use client";

import Link from "next/link";
import {
  LayoutDashboard,
  BookOpen,
  CalendarDays,
  ChartNoAxesColumn,
  Sparkles,
} from "lucide-react";

const menuItems = [
  { name: "Dashboard", href: "/", icon: LayoutDashboard },
  { name: "My Subjects", href: "/subjects", icon: BookOpen },
  { name: "Study Planner", href: "/planner", icon: CalendarDays },
  { name: "Progress", href: "/progress", icon: ChartNoAxesColumn },
  { name: "AI Assistant", href: "/ai-assistant", icon: Sparkles },
];

export default function Sidebar() {
  return (
    <aside className="w-64 min-h-screen bg-white border-r border-gray-200 p-6">
      <div className="mb-10">
        <h1 className="text-2xl font-bold text-indigo-600">
          StudyFlow.
        </h1>
        <p className="text-xs text-gray-500 mt-1">
          Your personal study space
        </p>
      </div>

      <p className="text-xs font-semibold text-gray-400 mb-4">
        MENU
      </p>

      <nav className="space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <Link
              key={item.name}
              href={item.href}
              className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-600 hover:bg-indigo-50 hover:text-indigo-600 transition"
            >
              <Icon size={20} />
              <span className="font-medium text-sm">
                {item.name}
              </span>
            </Link>
          );
        })}
      </nav>

      <div className="mt-12 p-4 bg-indigo-50 rounded-xl">
        <Sparkles className="text-indigo-600 mb-2" size={22} />
        <p className="text-sm font-semibold text-gray-800">
          Study smarter!
        </p>
        <p className="text-xs text-gray-500 mt-1">
          Let AI help you plan your learning.
        </p>
      </div>
    </aside>
  );
}