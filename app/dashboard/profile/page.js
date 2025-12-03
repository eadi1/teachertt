"use client";

import React, { useState, useEffect } from "react";
import ApiManager from "../../api/apimanager";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function ProfilePage() {
  const [user, setUser] = useState(null);
  const [form, setForm] = useState({
    name: "",
    user: "",
    picture: null,
    password: "",
    confirmPassword: "",
  });

  const [preview, setPreview] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const data = await ApiManager.get("/user/profile");

      setUser(data);
      setForm({
        name: data.name,
        user: data.user,
        picture: null,
        password: "",
        confirmPassword: "",
      });

      setPreview(data.picture);
    } catch (err) {
      toast.error("Failed to load profile!");
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setForm({ ...form, picture: file });
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSave = async () => {
    if (!form.name.trim() || !form.user.trim()) {
      toast.error("All fields are required!");
      return;
    }

    if (form.password && form.password !== form.confirmPassword) {
      toast.error("Passwords do not match!");
      return;
    }

    setSaving(true);

    try {
      const fd = new FormData();
      fd.append("name", form.name);
      fd.append("user", form.user);
      if (form.picture) fd.append("picture", form.picture);
      if (form.password) fd.append("password", form.password);

      await ApiManager.put("/user/update-profile", fd, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      toast.success("Profile updated successfully!");
      fetchProfile();
    } catch (err) {
      toast.error("Update failed!");
    } finally {
      setSaving(false);
    }
  };

  if (!user) return <p className="text-center p-6">Loading...</p>;

  return (
    <main className="max-w-lg mx-auto p-4 pt-6">

      <ToastContainer />

      <div className="bg-white shadow rounded-xl overflow-hidden">

        {/* TOP SECTION (IMAGE) */}
        <div className="bg-indigo-900 text-white p-6 flex flex-col items-center">
          <h1 className="text-xl font-semibold mb-3">My Profile</h1>

          <label htmlFor="imgUpload" className="cursor-pointer">
            <img
              src={preview || "/default-avatar.png"}
              className="w-28 h-28 rounded-full border-4 border-white object-cover"
              alt="Profile"
            />
          </label>

          <input
            id="imgUpload"
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleFileChange}
          />
        </div>

        {/* FORM AREA */}
        <div className="p-6 space-y-3">

          <div>
            <label className="block font-semibold mb-1">Name</label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              className="w-full border rounded-lg px-3 py-2"
            />
          </div>

          <div>
            <label className="block font-semibold mb-1">Email / Username</label>
            <input
              type="email"
              name="user"
              value={form.user}
              onChange={handleChange}
              className="w-full border rounded-lg px-3 py-2"
            />
          </div>

          <div>
            <label className="block font-semibold mb-1">Role</label>
            <input
              type="text"
              value={user.role}
              disabled
              className="w-full border rounded-lg px-3 py-2 bg-gray-100"
            />
          </div>

          <div>
            <label className="block font-semibold mb-1">Verified</label>
            <input
              type="text"
              value={user.verified}
              disabled
              className="w-full border rounded-lg px-3 py-2 bg-gray-100"
            />
          </div>

          <div>
            <label className="block font-semibold mb-1">New Password</label>
            <input
              type="password"
              name="password"
              placeholder="Leave blank to keep current"
              value={form.password}
              onChange={handleChange}
              className="w-full border rounded-lg px-3 py-2"
            />
          </div>

          <div>
            <label className="block font-semibold mb-1">Confirm Password</label>
            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm password"
              value={form.confirmPassword}
              onChange={handleChange}
              className="w-full border rounded-lg px-3 py-2"
            />
          </div>

          <button
            onClick={handleSave}
            disabled={saving}
            className="w-full bg-indigo-600 text-white py-3 rounded-lg mt-2 font-semibold hover:bg-indigo-700 transition"
          >
            {saving ? "Saving..." : "Save Changes"}
          </button>

        </div>
      </div>
    </main>
  );
}
