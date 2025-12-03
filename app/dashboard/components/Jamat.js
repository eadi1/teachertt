"use client";

import { useState } from "react";
import useJamat from "../../api/usejamat";

export default function SelectJamat({ onChange }) {
  const { data: classes, loading, refresh } = useJamat(); // classes = data from API
  const [selectedClass, setSelectedClass] = useState("");

  if (loading)
    return (
      <div className="p-4 space-y-2">
        <div className="h-6 w-48 bg-gray-300 rounded animate-pulse"></div>
        <div className="h-10 w-full bg-gray-200 rounded animate-pulse"></div>
        <div className="h-6 w-32 bg-gray-300 rounded animate-pulse"></div>
      </div>
    );

  const handleClassChange = (e) => {
    const value = e.target.value;
    setSelectedClass(value);
    if (onChange) onChange(value); // send value to parent
  };

  return (
    <div className="p-4">
      {/* Dropdown */}
      <select
        value={selectedClass}
        onChange={handleClassChange}
        className="p-2 border border-gray-300 rounded-xl w-full"
      >
        <option value="">-- Choose Jamat --</option>
        {classes?.map((cls) => (
          <option key={cls.id} value={cls.id}>
            {cls.name}
          </option>
        ))}
      </select>
    </div>
  );
}
