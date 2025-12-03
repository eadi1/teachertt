"use client";

import React, { useEffect, useState, useCallback } from "react";
import ApiManager from "../../api/apimanager";
import SelectJamat from "../components/Jamat";
import Image from "next/image";

// Memoized Student Row with displayName
const StudentRow = React.memo(({ student, onMark }) => {
  const status = student.attendance?.status?.toUpperCase();

  const getButtonClass = (s) => {
    if (status === s) {
      return s === "P"
        ? "bg-green-500"
        : s === "A"
        ? "bg-red-500"
        : "bg-yellow-500";
    }
    return "bg-gray-300 text-gray-700";
  };

  return (
    <div
      className={`flex justify-between items-center p-3 bg-white rounded-xl shadow ${
        student.attendance?.id ? "border-2 border-blue-300" : ""
      }`}
    >
      <div className="flex items-center space-x-3">
       
        <div>
          <div className="font-medium text-gray-800">{student.name}</div>
          <div className="text-sm text-gray-500">Roll: {student.roll}</div>
        </div>
      </div>

      <div className="flex space-x-2">
        {["P", "A", "L"].map((s) => (
          <button
            key={s}
            onClick={() => onMark(student.id, s)}
            className={`px-3 py-1 rounded-full text-white text-sm font-medium ${getButtonClass(
              s
            )}`}
          >
            {s}
          </button>
        ))}
      </div>
    </div>
  );
});
StudentRow.displayName = "StudentRow";

export default function AttendancePage() {
  const [classes, setClasses] = useState([]);
  const [selectedClass, setSelectedClass] = useState("");
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(false);

  const today = new Date().toISOString().slice(0, 10);

  // Fetch students + attendance when class changes
  const handleClassChange = async (classId) => {
    setSelectedClass(classId);
    setStudents([]);
    if (!classId) return;

    setLoading(true);
    try {
      const data = await ApiManager.get(
        `/attandance/jamat/${classId}/date/${today}`
      );

      const formatted = (data || []).map((s) => ({
        ...s,
        attendance: s.attendance
          ? { ...s.attendance, status: s.attendance.status.toUpperCase() }
          : null,
      }));

      setStudents(formatted);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Mark attendance
  const handleMark = useCallback(
    async (studentId, status) => {
      setStudents((prev) =>
        prev.map((s) =>
          s.id === studentId
            ? { ...s, attendance: { ...s.attendance, status } }
            : s
        )
      );

      const student = students.find((s) => s.id === studentId);
      if (!student) return;

      try {
        if (student.attendance?.id) {
          await ApiManager.put(`/attandance/${student.attendance.id}`, { status });
          return;
        }

        const payload = {
          student_id: studentId,
          attendance_date: today,
          attendance_time: new Date().toLocaleTimeString(),
          status,
        };

        const res = await ApiManager.post("/attandance", payload);
        if (res.success) {
          setStudents((prev) =>
            prev.map((s) =>
              s.id === studentId
                ? { ...s, attendance: { status, id: res.id } }
                : s
            )
          );
        }
      } catch (err) {
        console.error("Failed to update attendance:", err);
      }
    },
    [students, today]
  );

  return (
    <div className="max-w-md mx-auto mt-6 space-y-6 p-4">
      {/* Class select */}
      <div>
        <label className="block mb-2 font-medium text-gray-700">
          জামাত নির্বাচন করুন
        </label>
        <SelectJamat onChange={handleClassChange} />
      </div>

      {/* Loading skeleton */}
      {loading && (
        <div className="space-y-3 mt-4">
          {[...Array(5)].map((_, i) => (
            <div
              key={i}
              className="animate-pulse flex justify-between items-center p-3 bg-gray-200 rounded-xl"
            >
              <div className="h-4 bg-gray-300 rounded w-24"></div>
              <div className="flex space-x-2">
                <div className="h-8 w-8 rounded-full bg-gray-300"></div>
                <div className="h-8 w-8 rounded-full bg-gray-300"></div>
                <div className="h-8 w-8 rounded-full bg-gray-300"></div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Student list */}
      {!loading && students.length > 0 && (
        <div className="space-y-2">
          {students.map((student) => (
            <StudentRow key={student.id} student={student} onMark={handleMark} />
          ))}
        </div>
      )}
    </div>
  );
}
