"use client";

import { useSession } from "next-auth/react";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function ProtectedPage() {
  const { data: session } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (!session) router.push("/chapter6/signin");
  }, [session]);

  if (!session) return <p>در حال هدایت به صفحه ورود...</p>;

  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold">صفحه محافظت‌شده</h1>
      <p>خوش آمدید، {session.user?.name} ✅</p>
    </main>
  );
}
