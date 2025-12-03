"use client";

import Link from "next/link";
import { useState } from "react";

export default function Drawer() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Hamburger Toggle Button */}
      <button
        onClick={() => setOpen(true)}
        className="fixed top-4 left-4 z-30 text-2xl text-black p-2 bg-white "
      >
        ☰
      </button>

      {/* Overlay */}
      {open && (
        <div
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-20"
          onClick={() => setOpen(false)}
        ></div>
      )}

      {/* Drawer Menu */}
      <div
        className={`fixed top-0 left-0 h-full w-64 bg-white shadow-2xl z-30 transform transition-transform duration-300 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Drawer Header */}
        <div className="p-6 text-lg font-semibold text-gray-800 border-b flex justify-between items-center">
          <span>App Menu</span>
          <button
            onClick={() => setOpen(false)}
            className="text-gray-600 text-xl font-bold"
          >
            ✕
          </button>
        </div>

        {/* Navigation Links */}
        <nav className="p-4 space-y-4">
          <Link
            className="block text-gray-700 font-medium hover:text-black"
            href="/dashboard"
            onClick={() => setOpen(false)}
          >
            🏠 Home
          </Link>

          <Link
            className="block text-gray-700 font-medium hover:text-black"
            href="/dashboard/profile"
            onClick={() => setOpen(false)}
          >
            👤 Profile
          </Link>

          <Link
            className="block text-gray-700 font-medium hover:text-black"
            href="/dashboard/homework"
            onClick={() => setOpen(false)}
          >
            📝 Homework
          </Link>
          <Link
            className="block text-gray-700 font-medium hover:text-black"
            href="/dashboard/yourhomework"
            onClick={() => setOpen(false)}
          >
            📝 Your Homework
          </Link>
          <Link
            className="block text-gray-700 font-medium hover:text-black"
            href="/dashboard/attendance"
            onClick={() => setOpen(false)}
          >
            📊 Attendance
          </Link>

          <Link
            className="block text-gray-700 font-medium hover:text-black"
            href="/dashboard/attendancereport"
            onClick={() => setOpen(false)}
          >
            📊 Attendance Report
          </Link>

          <Link
            className="block text-red-600 font-medium hover:text-red-800"
            href="/logout"
            onClick={() => setOpen(false)}
          >
            🚪 Logout
          </Link>
        </nav>
      </div>
    </>
  );
}
