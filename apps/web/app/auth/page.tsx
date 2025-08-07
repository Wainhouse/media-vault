"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "../context/AuthContext";

export default function AuthPage() {
  const router = useRouter();
  const { setIsAuthenticated } = useAuth();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [mode, setMode] = useState<"login" | "register">("login");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    const endpoint =
      mode === "login" ? "/api/auth/login" : "/api/auth/register";

    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    if (!res.ok) {
      const data = await res.json();
      setError(data.error || `${mode === "login" ? "Login" : "Signup"} failed`);
      return;
    }

    const { token } = await res.json();
    localStorage.setItem("token", token);
    setIsAuthenticated(true);
    router.push("/files");
  }

  return (
    <div className="flex items-center justify-center min-h-screen px-4 bg-gradient-to-b from-blue-500 to-indigo-600">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm bg-white rounded-[32px] p-10 md:p-12 shadow-xl space-y-8"
      >
        <h1 className="text-2xl font-semibold text-center text-black">
          {mode === "login" ? "Log In to Your Account" : "Create a New Account"}
        </h1>

        {error && (
          <div className="p-3 text-sm text-center text-red-600 border border-red-200 rounded-lg bg-red-50">
            {error}
          </div>
        )}

        <div className="space-y-4 ">
          <div>
            <label className="block mb-1 text-sm font-medium text-black">
              Email
            </label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              required
              placeholder="janedoe@mail.com"
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block mb-1 text-sm font-medium text-black">
              Password
            </label>
            <input
              type="password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              required
              placeholder="enter your password"
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        <button
          type="submit"
          className="w-full py-2.5 mt-2 bg-black text-white font-medium rounded-full hover:bg-gray-900 transition"
        >
          {mode === "login" ? "Log in" : "Register"}
        </button>

        <div className="flex justify-between pt-2 text-sm text-gray-600">
          <button
            type="button"
            onClick={() => setMode(mode === "login" ? "register" : "login")}
            className="hover:underline"
          >
            {mode === "login" ? "Create an account" : "Have an account?"}
          </button>
          <button type="button" className="hover:underline">
            Forgot password?
          </button>
        </div>
      </form>
    </div>
  );
}
