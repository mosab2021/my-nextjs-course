"use client";

import { useEffect, useState } from "react";

interface Post {
  title: string;
  content: string;
}

export default function Chapter3() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  // 📌 گرفتن لیست پست‌ها از API
  const fetchPosts = async () => {
    try {
      const res = await fetch("/api/posts");
      const data = await res.json();
      if (Array.isArray(data)) {
        setPosts(data);
      } else {
        setPosts([]); // 🔥 اگه آرایه نبود، خالی بذار
      }
    } catch (error) {
      console.error("خطا در دریافت پست‌ها:", error);
      setPosts([]); // 🔥 اگه خطا شد، لیست خالی
    }
  };


  // 📌 ذخیره پست جدید در Mongo + PostgreSQL
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const res = await fetch("/api/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, content }),
      });

      if (res.ok) {
        setTitle("");
        setContent("");
        fetchPosts(); // بعد از ذخیره دوباره لیست پست‌ها رو می‌گیریم
      }
    } catch (error) {
      console.error("خطا در ذخیره پست:", error);
    }
  };

  // 📌 اجرای fetchPosts فقط یکبار بعد از بارگذاری صفحه
  useEffect(() => {
    fetchPosts();
  }, []);

  return (
    <div className="max-w-3xl mx-auto p-6 bg-gray-50 rounded-xl shadow-lg mt-10">
      <h1 className="text-3xl font-bold mb-6 text-blue-700 text-center">
        فصل ۳: API و Data Fetching
      </h1>

      {/* 📌 فرم اضافه کردن پست */}
      <form onSubmit={handleSubmit} className="mb-6 space-y-3">
        <input
          type="text"
          placeholder="عنوان"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="border p-3 rounded w-full bg-white text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400"
          required
        />
        <textarea
          placeholder="محتوا"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="border p-3 rounded w-full h-24 bg-white text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400"
          required
        />
        <button
          type="submit"
          className="px-6 py-2 bg-blue-600 text-white font-semibold rounded hover:bg-blue-700 transition-colors duration-200"
        >
          ذخیره پست
        </button>
      </form>


      {/* 📌 نمایش پست‌ها */}
      <div className="space-y-4">
        {posts.length === 0 && (
          <p className="text-gray-500 text-center">هیچ پستی موجود نیست.</p>
        )}
        {posts.map((post, idx) => (
          <div
            key={idx}
            className="p-4 bg-white border rounded shadow-sm hover:shadow-md transition"
          >
            <h2 className="font-bold text-lg text-gray-800">{post.title}</h2>
            <p className="text-gray-600">{post.content}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
