"use client";

import { useState } from "react";

export default function Chapter6Page() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (res.ok) {
        setMessage(`ورود موفق: ${data.name}`);
      } else {
        setMessage(`خطا: ${data.error}`);
      }
    } catch (err) {
      console.error(err);
      setMessage("خطا در اتصال به سرور");
    }
  };

  return (
    <main className="p-8 space-y-6 max-w-md">
      <h1 className="text-3xl font-bold">فصل ۶: احراز هویت</h1>

      <form onSubmit={handleLogin} className="flex flex-col gap-3">
        <input
          type="email"
          placeholder="ایمیل"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="border px-2 py-1 rounded"
          required
        />
        <input
          type="password"
          placeholder="رمز عبور"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="border px-2 py-1 rounded"
          required
        />
        <button
          type="submit"
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          ورود
        </button>
      </form>

      {message && <p className="mt-2 text-sm text-gray-700">{message}</p>}
    </main>
  );
}
