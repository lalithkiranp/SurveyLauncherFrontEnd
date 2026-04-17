import { useState } from "react";
import axios from "../api/axios";

export default function Login() {
  const [data, setData] = useState({ username: "", password: "" });

  const handleLogin = async () => {
    try {
      const res = await axios.post("/auth/login", data);
      localStorage.setItem("token", res.data);
      window.location.href = "/dashboard";
    } catch {
      alert("Login failed");
    }
  };

  return (
    <main className="min-h-screen bg-sky-50 px-4 py-10 sm:px-6">
      <div className="mx-auto w-full max-w-md rounded-4xl border border-sky-200/60 bg-white/95 p-8 shadow-2xl shadow-sky-200/30 backdrop-blur-sm">
        <div className="mb-6">
          <h2 className="text-3xl font-semibold text-slate-900">Admin Login</h2>
          <p className="mt-2 text-sm text-slate-600">Access the survey dashboard and manage your team.</p>
        </div>

        <div className="mt-8 space-y-4">
          <label className="block">
            <span className="text-sm font-medium text-slate-700">Username</span>
            <input
              className="mt-2 w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
              placeholder="Username"
              value={data.username}
              onChange={(e) => setData({ ...data, username: e.target.value })}
            />
          </label>

          <label className="block">
            <span className="text-sm font-medium text-slate-700">Password</span>
            <input
              type="password"
              className="mt-2 w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
              placeholder="Password"
              value={data.password}
              onChange={(e) => setData({ ...data, password: e.target.value })}
            />
          </label>
        </div>

        <button
          onClick={handleLogin}
          className="mt-8 w-full rounded-full bg-linear-to-r from-sky-500 to-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-xl shadow-sky-500/20 transition duration-300 hover:scale-[1.01] hover:shadow-sky-500/30"
        >
          Login
        </button>
      </div>
    </main>
  );
}
