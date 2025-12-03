"use client";

import { useEffect, useState } from "react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import ApiManager from "../../api/apimanager";

export default function HomeworkListPage() {
  const [homeworks, setHomeworks] = useState([]);
  const [jamat, setJamat] = useState([]);
  const [kitab, setKitab] = useState([]);
  const [sheet, setSheet] = useState([]);
  const [editing, setEditing] = useState(null);

  useEffect(() => {
    fetchAll();
  }, []);

  const fetchAll = async () => {
    try {
      const [hw, jm, kt, st] = await Promise.all([
        ApiManager.get("/homework"),
        ApiManager.get("/jamat"),
        ApiManager.get("/kitab"),
        ApiManager.get("/sheetnumber")
      ]);

      setHomeworks(hw);
      setJamat(jm);
      setKitab(kt);
      setSheet(st);
    } catch (err) {
      console.error(err);
      toast.error("Failed to load data!");
    }
  };

  const startEdit = (hw) => {
    setEditing({ ...hw });
  };

  const cancelEdit = () => {
    setEditing(null);
  };

  const saveEdit = async () => {
    try {
      await ApiManager.put(`/homework/${editing.id}`, editing);
      toast.success("Homework updated!");
      setEditing(null);
      fetchAll();
    } catch (err) {
      console.error(err);
      toast.error("Update failed!");
    }
  };

  const deleteHomework = async (id) => {
    if (!confirm("Are you sure to delete?")) return;

    try {
      await ApiManager.delete(`/homework/${id}`);
      toast.success("Deleted successfully!");
      fetchAll();
    } catch (err) {
      console.error(err);
      toast.error("Delete failed!");
    }
  };

  return (
    <div className="max-w-6xl mx-auto mt-8 p-4">
      <ToastContainer />
      <h1 className="text-2xl font-bold mb-4">📘 My Homework List</h1>

      {/* CARD VIEW GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {homeworks.map((hw) => {
          const sheetName = sheet.find((x) => x.id == hw.sheet_id)?.sheet_number;
          const subjectName = kitab.find((x) => x.id == hw.subject_id)?.name;
          const jamatName = jamat.find((x) => x.id == hw.class_id)?.name;

          return (
            <div
              key={hw.id}
              className="border rounded-lg p-4 shadow-md bg-white hover:shadow-lg transition"
            >
              <h2 className="text-lg font-semibold text-blue-700 mb-2">
                Sheet: {sheetName}
              </h2>

              <p className="text-gray-700">
                <strong>Subject:</strong> {subjectName}
              </p>

              <p className="text-gray-700">
                <strong>Jamat:</strong> {jamatName}
              </p>

              <p className="text-gray-600 mt-2">
                <strong>Description:</strong> <br />
                {hw.description}
              </p>

              <div className="mt-4 flex justify-between">
                <button
                  onClick={() => startEdit(hw)}
                  className="px-3 py-1 bg-blue-600 text-white rounded"
                >
                  Edit
                </button>
                <button
                  onClick={() => deleteHomework(hw.id)}
                  className="px-3 py-1 bg-red-600 text-white rounded"
                >
                  Delete
                </button>
              </div>
            </div>
          );
        })}

        {homeworks.length === 0 && (
          <p className="text-gray-500">No homework added yet.</p>
        )}
      </div>

      {/* EDIT MODAL */}
      {editing && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center">
          <div className="bg-white p-5 rounded shadow-lg w-full max-w-md">
            <h2 className="text-xl font-bold mb-4">Edit Homework</h2>

            {/* Sheet */}
            <label className="font-medium">Sheet Number</label>
            <select
              className="w-full p-2 border rounded mb-3"
              value={editing.sheet_id}
              onChange={(e) =>
                setEditing({ ...editing, sheet_number: e.target.value })
              }
            >
              <option value="">Select Sheet</option>
              {sheet.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.sheet_number} - {new Date(s.date).toLocaleDateString("en-GB")}
                </option>
              ))}
            </select>

            {/* Subject */}
         <label className="font-medium">Subject</label>
<select
  className="w-full p-2 border rounded mb-3"
  value={editing.subject_id}
  onChange={(e) => {
    const selectedId = Number(e.target.value);
    const selectedSubject = kitab.find(k => k.id === selectedId);

    setEditing({
      ...editing,
      subject_id: selectedId,
      class_id: selectedSubject?.jamat || "",
    });
  }}
>
  <option value="">Select Subject</option>
  {kitab.map((k) => (
    <option key={k.id} value={k.id}>
      {k.name} - {jamat.find(j => j.id === k.jamat)?.name || "Unknown Jamat"}
    </option>
  ))}
</select>

         

            {/* Description */}
            <label className="font-medium">Description</label>
            <textarea
              className="w-full p-2 border rounded h-24 mb-4"
              value={editing.description}
              onChange={(e) =>
                setEditing({ ...editing, description: e.target.value })
              }
            />

            <div className="flex justify-end">
              <button
                className="px-3 py-1 bg-gray-500 text-white rounded mr-2"
                onClick={cancelEdit}
              >
                Cancel
              </button>

              <button
                className="px-3 py-1 bg-green-600 text-white rounded"
                onClick={saveEdit}
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
