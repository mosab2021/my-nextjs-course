"use client";

import { useState } from "react";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password }),
    });
    const data = await res.json();
    alert(data.message || data.error);
  };

  return (
    <main className="p-8 max-w-md mx-auto space-y-4">
      <h1 className="text-3xl font-bold">ثبت‌نام آموزشی</h1>
      <form onSubmit={handleSubmit} className="flex flex-col gap-2">
        <input type="text" placeholder="نام" value={name} onChange={e => setName(e.target.value)} required className="border px-2 py-1 rounded"/>
        <input type="email" placeholder="ایمیل" value={email} onChange={e => setEmail(e.target.value)} required className="border px-2 py-1 rounded"/>
        <input type="password" placeholder="رمز" value={password} onChange={e => setPassword(e.target.value)} required className="border px-2 py-1 rounded"/>
        <button type="submit" className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600">ثبت‌نام</button>
      </form>
    </main>
  );
}
