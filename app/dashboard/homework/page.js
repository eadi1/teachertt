"use client";

import { useEffect, useState } from "react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import ApiManager from "../../api/apimanager";

export default function HomeworkFormPage() {
  const [homework, setHomework] = useState({
    sheet_number: "",
    jamat: "",
    subject: "",
    description: ""
  });

  const [sheetData, setSheetData] = useState([]);
  const [kitabData, setKitabData] = useState([]);
  const [jamat, setJamat] = useState([]);

  useEffect(() => {
    fetchSheetNumbers();
    fetchKitab();
    fetchJamat();
  }, []);

  const fetchSheetNumbers = async () => {
    try {
      const res = await ApiManager.get("/sheetnumber");
      setSheetData(res); // array of { id, sheet_number, date }
    } catch (err) {
      console.error("Failed to fetch sheet numbers:", err);
      setSheetData([]);
    }
  };

  const fetchKitab = async () => {
    try {
      const res = await ApiManager.get("/kitab");
      setKitabData(res); // array of { id, name, jamat }
    } catch (err) {
      console.error("Failed to fetch kitab:", err);
      setKitabData([]);
    }
  };
  const fetchJamat = async () => {
    try {
      const res = await ApiManager.get("/jamat");
      setJamat(res); // array of { id, name, jamat }
    } catch (err) {
      console.error("Failed to fetch kitab:", err);
      setJamat([]);
    }
  };
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!homework.sheet_number || !homework.jamat || !homework.subject || !homework.description) {
      toast.error("All fields are required!");
      return;
    }

    try {
      await ApiManager.post("/homework", homework);
      toast.success("Homework Added Successfully!");
      setHomework({ sheet_number: "", jamat: "", subject: "", description: "" });
    } catch (err) {
      toast.error("Failed to add homework!");
      console.error(err);
    }
  };

  return (
    <div className="max-w-3xl mx-auto mt-6 p-4">
      <ToastContainer />
      <h1 className="text-2xl font-bold mb-4">Create Homework</h1>

      <form className="space-y-4" onSubmit={handleSubmit}>

        {/* Sheet Number */}
        <div>
          <label className="font-medium">Sheet Number</label>
          <select
            className="w-full p-2 border rounded"
            value={homework.sheet_number}
            onChange={(e) =>
              setHomework({ ...homework, sheet_number: e.target.value })
            }
          >
            <option value="">Select Sheet</option>
            {sheetData.map((sheet) => (
              <option key={sheet.id} value={sheet.id}>
                {sheet.sheet_number} - {new Date(sheet.date).toLocaleDateString("en-GB")}
              </option>
            ))}
          </select>
        </div>

        {/* Kitab / Subject */}
        <div>
          <label className="font-medium">Subject</label>
         <select
  className="w-full p-2 border rounded"
  value={`${homework.subject}||${homework.jamat}`}
  onChange={(e) => {
    const [subjectName, jamatId] = e.target.value.split("||");
    setHomework({ ...homework, subject: subjectName, jamat: jamatId });
  }}
>
  <option value="">Select Subject</option>
  {kitabData.map((kitab) => (
    <option
      key={kitab.id}
      value={`${kitab.id}||${kitab.jamat}`} // subject||jamatId
    >
      {kitab.name} - {jamat.find(j => j.id === kitab.jamat)?.name || 'Unknown Jamat'}
    </option>
  ))}
</select>

        </div>

        {/* Description */}
        <div>
          <label className="font-medium">Description</label>
          <textarea
            className="w-full p-2 h-32 border rounded"
            value={homework.description}
            onChange={(e) =>
              setHomework({ ...homework, description: e.target.value })
            }
            placeholder="Write homework details..."
          />
        </div>

        <button
          type="submit"
          className="w-full p-3 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          Save Homework
        </button>
      </form>
    </div>
  );
}
