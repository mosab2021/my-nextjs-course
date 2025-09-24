"use client";

import { signIn } from "next-auth/react";

export default function SignInPage() {
  const handleCredentialsLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const email = (e.target as any).email.value;
    const password = (e.target as any).password.value;

    const res = await signIn("credentials", { redirect: false, email, password });
    if (res?.error) alert(res.error);
    else alert("ورود موفق ✅");
  };

  return (
    <main className="p-8 max-w-md mx-auto space-y-6">
      <h1 className="text-3xl font-bold">ورود / ثبت‌نام</h1>

      <form onSubmit={handleCredentialsLogin} className="flex flex-col gap-2">
        <input type="email" name="email" placeholder="ایمیل" className="border px-2 py-1 rounded" required />
        <input type="password" name="password" placeholder="رمز" className="border px-2 py-1 rounded" required />
        <button type="submit" className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">
          ورود با ایمیل
        </button>
      </form>

      <button
        className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
        onClick={() => signIn("google")}
      >
        ورود با گوگل
      </button>
    </main>
  );
}
