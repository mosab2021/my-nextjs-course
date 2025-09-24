"use client";
import { useEffect, useState } from "react";

export default function CSRPage() {
  const [posts, setPosts] = useState<any[]>([]);

  useEffect(() => {
    fetch("/api/posts") // از API دیتا می‌گیریم
      .then((res) => res.json())
      .then((data) => setPosts(data));
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">📌 CSR - Client Side Rendering</h1>
      {posts.length === 0 ? (
        <p>⏳ در حال بارگذاری...</p>
      ) : (
        <ul className="space-y-2">
          {posts.map((p, idx) => (
            <li key={idx} className="p-3 bg-purple-100 rounded">
              <strong>{p.title}</strong> - {p.content}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
