"use client";

import React, { useEffect, useState } from "react";
import ApiManager from "../../api/apimanager";
import { FaPhone ,FaCalendar} from "react-icons/fa";
import SelectJamat from "../components/Jamat";
import Link from "next/link";

const BASE_URL = process.env.NEXT_PUBLIC_API_URL; // Next.js env

export default function AttendanceReportPage() {
  const [classes, setClasses] = useState([]);
  const [selectedClass, setSelectedClass] = useState("");
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [date, setDate] = useState(new Date());

  const formatDate = (d) => d.toISOString().slice(0, 10);

  useEffect(() => {
    async function fetchClasses() {
      try {
        const data = await ApiManager.get("/jamat");
        setClasses(data || []);
      } catch (err) {
        console.error(err);
      }
    }
    fetchClasses();
  }, []);

  const fetchAttendance = async (classId, d) => {
    if (!classId) return;
    setLoading(true);
    try {
      const data = await ApiManager.get(
        `/attandance/jamat/${classId}/date/${formatDate(d)}`
      );
      setStudents(
        (data || []).map((s) => ({
          ...s,
          attendance: s.attendance
            ? { ...s.attendance, status: s.attendance.status.toUpperCase() }
            : null,
        }))
      );
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleClassChange = (classId) => {
    setSelectedClass(classId);
    setStudents([]);
    fetchAttendance(classId, date);
  };

  const handlePreviousDay = () => {
    const prevDate = new Date(date);
    prevDate.setDate(prevDate.getDate() - 1);
    setDate(prevDate);
    fetchAttendance(selectedClass, prevDate);
  };

  const getCardColor = (status) => {
    switch (status) {
      case "P":
        return "bg-green-400";
      case "A":
        return "bg-red-400";
      case "L":
        return "bg-yellow-400";
      default:
        return "bg-gray-200";
    }
  };

  return (
    <div className="max-w-4xl mx-auto mt-6 p-4 space-y-4">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <label className="block mb-1 font-medium text-gray-700">Select Class</label>
          <SelectJamat onChange={handleClassChange}></SelectJamat>
        </div>

        <div>
          <button
            onClick={handlePreviousDay}
            className="px-4 py-2 bg-blue-500 text-white rounded-xl"
          >
            Previous
          </button>
          <div className="mt-1 text-sm text-gray-600">{formatDate(date)}</div>
        </div>
      </div>

      {/* Students cards */}
      {loading && <div>Loading...</div>}
      {!loading && students.length === 0 && <div>No students found</div>}

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {students.map((student) => (
  <div
    key={student.id}
    className={`p-4 rounded-xl shadow-lg flex justify-between items-center transition-transform hover:scale-105 ${getCardColor(
      student.attendance?.status
    )}`}
  >
    {/* Student Info */}
    <div className="flex items-center space-x-4">
      {student.photo ? (
        <img
          src={`${BASE_URL}/${student.photo.replaceAll("\\", "/")}`}
          alt={student.name}
          className="w-16 h-16 rounded-full object-cover border-2 border-white shadow-sm"
        />
      ) : (
        <div className="w-16 h-16 rounded-full bg-gray-300 flex items-center justify-center text-gray-500 font-semibold">
          {student.name[0]}
        </div>
      )}
      <div>
        <div className="font-medium text-gray-900 text-lg">{student.name}</div>
        <div className="text-sm text-gray-700 " style={{textAlign:"left",}}>Roll: {student.roll}</div>
      </div>
    </div>

    {/* Actions */}
    <div className="flex items-center space-x-3">
      {/* Calendar link */}
      <Link
        href={`/dashboard/attendancereport/${student.id}`}
        className="p-3 bg-blue-500 rounded-full flex items-center justify-center hover:bg-blue-600 transition"
      >
        <FaCalendar className="text-white text-xl" />
      </Link>

      {/* Phone icon */}
      {student.phone && (
        <a
          href={`tel:${student.phone}`}
          className="p-3 bg-green-500 rounded-full flex items-center justify-center hover:bg-green-600 transition"
        >
          <FaPhone className="text-white text-xl rotate-180" />
        </a>
      )}
    </div>
  </div>
))}

      </div>
    </div>
  );
}
