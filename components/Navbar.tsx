"use client";

import Link from "next/link";
import { useSession, signOut } from "next-auth/react";

interface Subchapter {
  title: string;
  path: string;
}
interface Chapter {
  id: number;
  title: string;
  path: string;
  subchapters?: Subchapter[];
}

export default function Navbar() {
  // const { data: session } = useSession();

  const chapters: Chapter[] = [
    { id: 1, title: "فصل ۱: مقدمات", path: "/chapter1" },
    { id: 2, title: "فصل ۲: مسیرها و رندرینگ", path: "/chapter2" },
    { id: 3, title: "فصل ۳: API و Data Fetching", path: "/chapter3" },

    // این همان موردی است که گفتی فراموش کردم — فصل ۴: استایل و UI
    { id: 4, title: "فصل ۴: استایل و UI", path: "/chapter4" },

    // فصل رندرینگ را جدا نگه داشتم تا زیرمنوهای SSR/SSG/ISR/CSR داشته باشد
    {
      id: 8,
      title: "فصل ۴: رندرینگ (SSR, SSG, ISR, CSR)",
      path: "/chapter4/rendering",
      subchapters: [
        { title: "🔵 SSR", path: "/chapter4/ssr" },
        { title: "🟢 SSG", path: "/chapter4/ssg" },
        { title: "🟡 ISR", path: "/chapter4/isr" },
        { title: "🟣 CSR", path: "/chapter4/csr" },
      ],
    },

    { id: 5, title: "فصل ۵: State و دیتابیس", path: "/chapter5" },
    { id: 6, title: "فصل ۶: احراز هویت", path: "/chapter6" },
    { id: 7, title: "فصل ۷: دیپلویمنت", path: "/chapter7" },
  ];

  return (
    <nav className="bg-gray-800 text-white p-4">
      <ul className="flex flex-wrap gap-6">
        {chapters.map((ch) => (
          <li key={ch.id} className="relative group">
            <Link href={ch.path} className="hover:text-yellow-300">
              {ch.title}
            </Link>

            {ch.subchapters && (
              <ul className="absolute left-0 mt-2 hidden group-hover:block bg-gray-900 text-sm rounded-lg shadow-lg p-2">
                {ch.subchapters.map((sub, idx) => (
                  <li key={idx} className="px-4 py-2 hover:bg-gray-700 rounded">
                    <Link href={sub.path}>{sub.title}</Link>
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
        {/* <div>
        {session ? (
          <div className="flex gap-3 items-center">
            <span>{session.user?.name}</span>
            <button
              onClick={() => signOut({ callbackUrl: "/chapter6/signin" })}
              className="px-2 py-1 bg-red-500 rounded hover:bg-red-600"
            >
              خروج
            </button>
          </div>
        ) : (
          <Link href="/chapter6/signin" className="px-2 py-1 bg-green-500 rounded hover:bg-green-600">
            ورود / ثبت‌نام
          </Link>
        )}
      </div> */}
    </nav>
  );
}
