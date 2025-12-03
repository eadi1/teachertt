"use client";

import { useState } from "react";
import Cookies from "js-cookie";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import ApiManager from "../api/apimanager";
import Link from "next/link";
import { redirect } from "next/navigation";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  /** -----------------------------
   * LOGIN FUNCTION
   * ----------------------------- */
  const handleLogin = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      toast.error("Email & Password required!");
      return;
    }

    const loginData = { email, password };

    try {
      const data = await ApiManager.post("/login", loginData);

      if (!data || !data.token) {
        toast.error("Invalid login response!");
        return;
      }

      const { user, token, expires_in } = data;

      const cookieOptions = { secure: true, sameSite: "strict" };
      if (expires_in)
        cookieOptions.expires = new Date(Date.now() + expires_in * 1000);

      Cookies.set("userId", user.id, cookieOptions);
      Cookies.set("role", user.role, cookieOptions);
      Cookies.set("token", token, cookieOptions);
      Cookies.set("app_key", user.app_key, cookieOptions);
      Cookies.set("picture", user.picture, cookieOptions);
      Cookies.set(
        "permissions",
        JSON.stringify(user.permissions || []),
        cookieOptions
      );

      toast.success("Login Successful!");

      setTimeout(() => window.location.href = "/", 800);
     
    } catch (err) {
      toast.error(err.message || "Login failed!");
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
          Welcome Back
        </h2>
        <p className="text-center text-gray-500 mb-6">Login to continue</p>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="text-gray-600 text-sm">Email</label>
            <input
              type="email"
              className="w-full mt-1 px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-green-400 focus:outline-none text-gray-800"
              placeholder="example@mail.com"
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div>
            <label className="text-gray-600 text-sm">Password</label>
            <input
              type="password"
              className="w-full mt-1 px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-green-400 focus:outline-none text-gray-800"
              placeholder="••••••••"
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-black text-white rounded-xl font-semibold text-lg active:scale-95 transition-transform"
          >
            Login
          </button>
        </form>

        <div className="text-center mt-4 text-gray-600">
          If you have been forget password?{" "}
        <Link href="/login/forgetpassword" className="text-green-600 font-semibold"> Forget Password</Link>
        </div>
      </div>
    </div>
  );
}
