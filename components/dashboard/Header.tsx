"use client";

import { Bell, Search, UserCircle } from "lucide-react";

export default function Header() {
  return (
    <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 border-b border-gray-200">

      <div>
        <h2 className="text-xl font-bold text-gray-800">
          Dashboard
        </h2>
        <p className="text-sm text-gray-500">
          Welcome back! Ready to study today?
        </p>
      </div>

      <div className="flex items-center gap-4">

        <div className="flex items-center bg-gray-100 rounded-xl px-3 py-2">
          <Search size={18} className="text-gray-400" />
          <input
            type="text"
            placeholder="Search..."
            className="bg-transparent outline-none px-2 text-sm w-32 sm:w-40"
          />
        </div>

        <button className="text-gray-500 hover:text-indigo-600">
          <Bell size={21} />
        </button>

        <div className="flex items-center gap-2">
          <UserCircle size={30} className="text-indigo-600" />
          <span className="text-sm font-medium text-gray-700">
            Student
          </span>
        </div>

      </div>
    </header>
  );
}