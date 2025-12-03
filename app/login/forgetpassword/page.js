"use client";

import { useState } from "react";
import Cookies from "js-cookie";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import ApiManager from "../../api/apimanager";
import Link from "next/link";

export default function Forget() {
  const [email, setEmail] = useState("");

  /** -----------------------------
   * FORGOT PASSWORD FUNCTION
   * ----------------------------- */
  const handleLogin = async (e) => {
    e.preventDefault();

    if (!email) {
      toast.error("Email is required!");
      return;
    }

    try {
      const data = await ApiManager.post("/forgot-password/request", { email });

      if (data?.success) {
        toast.success("Password reset link sent to your email!");
        setEmail("");
      } else {
        toast.error(data?.message || "Error sending reset link");
      }
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-6 py-10">
      <ToastContainer />
      <div className="bg-white rounded-3xl w-full max-w-sm shadow-xl p-6">
        
        {/* Logo */}
        <div className="flex justify-center mb-6">
          <div className="w-20 h-20 rounded-full bg-black/80 flex items-center justify-center text-white text-3xl font-bold">
            APP
          </div>
        </div>

        <h2 className="text-center text-2xl font-bold text-gray-800 mb-1">
          Forget Password
        </h2>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="text-gray-600 text-sm">Email</label>
            <input
              type="email"
              className="w-full mt-1 px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-green-400 focus:outline-none text-gray-800"
              placeholder="example@mail.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-black text-white rounded-xl font-semibold text-lg active:scale-95 transition-transform"
          >
            Next
          </button>
        </form>

        <div className="text-center mt-4 text-gray-600">
          If you know password?{" "}
          <Link href="/login" className="text-green-600 font-semibold">
            Login
          </Link>
        </div>
      </div>
    </div>
  );
}
