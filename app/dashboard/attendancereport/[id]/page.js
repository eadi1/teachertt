"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import ApiManager from "../../../api/apimanager";

export default function StudentAttendancePage() {
  const params = useParams();
  const studentId = params.id;

  const [student, setStudent] = useState(null);
  const [attendanceData, setAttendanceData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const getMonthString = (date) => date.toISOString().slice(0, 7);

  const getCardColor = (status) => {
    switch ((status || "").toUpperCase()) {
      case "P": return "bg-green-400";
      case "A": return "bg-red-400";
      case "L": return "bg-yellow-400";
      default:  return "bg-gray-200";
    }
  };

  useEffect(() => {
    const fetchAttendance = async () => {
      setLoading(true);
      try {
        const data = await ApiManager.get(
          `/attandance/studentid/${studentId}/month/${getMonthString(currentMonth)}`
        );

        setStudent(data.student);
        setAttendanceData(data.attendance || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    if (studentId) fetchAttendance();
  }, [studentId, currentMonth]);

  const generateCalendar = () => {
    if (!student) return [];

    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const attendanceMap = {};
    attendanceData.forEach((a) => {
      attendanceMap[a.date.slice(0, 10)] = a.status;
    });

    return Array.from({ length: daysInMonth }, (_, i) => {
      const dateObj = new Date(year, month, i + 1);
      const dateKey = dateObj.toLocaleDateString("en-CA");
      const isToday = new Date().toLocaleDateString("en-CA") === dateKey;

      return {
        day: i + 1,
        date: dateKey,
        status: attendanceMap[dateKey] || null,
        isToday,
      };
    });
  };

  const handlePrevMonth = () => {
    const prev = new Date(currentMonth);
    prev.setMonth(prev.getMonth() - 1);
    setCurrentMonth(prev);
  };

  const handleNextMonth = () => {
    const next = new Date(currentMonth);
    next.setMonth(next.getMonth() + 1);
    setCurrentMonth(next);
  };

  return (
    <div className="max-w-4xl mx-auto p-4">

      {/* ==========================
          ⏳ Show Skeleton While Loading
      =========================== */}
      {loading && (
        <div className="max-w-4xl mx-auto p-6 animate-pulse">
          <div className="h-6 w-48 bg-gray-300 rounded mb-6"></div>

          <div className="flex items-center justify-between mb-6">
            <div className="h-8 w-20 bg-gray-300 rounded"></div>
            <div className="h-6 w-32 bg-gray-300 rounded"></div>
            <div className="h-8 w-20 bg-gray-300 rounded"></div>
          </div>

          <div className="grid grid-cols-7 gap-2">
            {Array.from({ length: 35 }).map((_, i) => (
              <div key={i} className="h-10 bg-gray-300 rounded"></div>
            ))}
          </div>

          <div className="mt-8 flex space-x-6">
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-gray-300 rounded"></div>
              <div className="h-4 w-16 bg-gray-300 rounded"></div>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-gray-300 rounded"></div>
              <div className="h-4 w-16 bg-gray-300 rounded"></div>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-gray-300 rounded"></div>
              <div className="h-4 w-16 bg-gray-300 rounded"></div>
            </div>
          </div>
        </div>
      )}

      {/* ==========================
          ✔ Show Real Content After Loading
      =========================== */}
      {!loading && student && (
        <>
          <h1 className="text-2xl font-bold mb-4">
            {student.name} (Roll: {student.roll})
          </h1>

          <div className="flex items-center justify-between mb-4">
            <button
              onClick={handlePrevMonth}
              className="px-3 py-1 bg-gray-300 rounded hover:bg-gray-400"
            >
              Prev
            </button>
            <span className="font-medium">
              {currentMonth.toLocaleString("default", { month: "long" })}{" "}
              {currentMonth.getFullYear()}
            </span>
            <button
              onClick={handleNextMonth}
              className="px-3 py-1 bg-gray-300 rounded hover:bg-gray-400"
            >
              Next
            </button>
          </div>

          <div className="grid grid-cols-7 gap-2">
            {generateCalendar().map((day) => (
              <div
                key={day.date}
                className={`h-10 flex items-center justify-center text-white font-medium rounded 
                ${getCardColor(day.status)} ${day.isToday ? "ring-2 ring-blue-500" : ""}`}
              >
                {day.day}
              </div>
            ))}
          </div>

          <div className="mt-4 flex space-x-4 text-sm">
            <div className="flex items-center space-x-1">
              <div className="w-4 h-4 bg-green-400 rounded"></div>
              <span>Present</span>
            </div>
            <div className="flex items-center space-x-1">
              <div className="w-4 h-4 bg-red-400 rounded"></div>
              <span>Absent</span>
            </div>
            <div className="flex items-center space-x-1">
              <div className="w-4 h-4 bg-yellow-400 rounded"></div>
              <span>Leave</span>
            </div>
            <div className="flex items-center space-x-1">
              <div className="w-4 h-4 bg-gray-200 rounded border"></div>
              <span>No Data</span>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
