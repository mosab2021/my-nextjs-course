"use client";

import { useState, useEffect, useContext, createContext } from "react";

// --------------------
// تایپ‌ها
// --------------------
interface AppState {
  count: number;
  increment: () => void;
  decrement: () => void;
}

interface Post {
  source: "MongoDB" | "Postgres" | "MySQL";
  title: string;
  content: string;
}

// --------------------
// Context API
// --------------------
const CounterContext = createContext<AppState | undefined>(undefined);

export default function Chapter5RealPage() {
  const [localCount, setLocalCount] = useState<number>(0);

  return (
    <CounterProvider>
      <main className="p-8 space-y-8">
        <h1 className="text-3xl font-bold">فصل ۵: State و دیتابیس (نسخه واقعی)</h1>

        {/* بخش ۱: State محلی */}
        <section className="space-y-2">
          <h2 className="text-2xl font-semibold">State محلی با useState</h2>
          <div className="flex items-center gap-4">
            <button
              className="px-4 py-2 bg-red-500 text-white rounded"
              onClick={() => setLocalCount((prev) => prev - 1)}
            >
              -
            </button>
            <span className="text-xl font-mono">{localCount}</span>
            <button
              className="px-4 py-2 bg-green-500 text-white rounded"
              onClick={() => setLocalCount((prev) => prev + 1)}
            >
              +
            </button>
          </div>
        </section>

        {/* بخش ۲: Context API */}
        <section className="space-y-2">
          <h2 className="text-2xl font-semibold">Context API</h2>
          <CounterDisplay />
        </section>

        {/* بخش ۳: دیتابیس واقعی */}
        <section className="space-y-2">
          <h2 className="text-2xl font-semibold">Posts از MongoDB + PostgreSQL + MySQL</h2>
          <DatabaseDemo />
        </section>
      </main>
    </CounterProvider>
  );
}

// --------------------
// Context Provider
// --------------------
function CounterProvider({ children }: { children: React.ReactNode }) {
  const [count, setCount] = useState<number>(0);

  const increment = () => setCount((prev) => prev + 1);
  const decrement = () => setCount((prev) => prev - 1);

  return (
    <CounterContext.Provider value={{ count, increment, decrement }}>
      {children}
    </CounterContext.Provider>
  );
}

// --------------------
// نمایش شمارنده Context
// --------------------
function CounterDisplay() {
  const context = useContext(CounterContext);
  if (!context) return null;

  return (
    <div className="flex items-center gap-4">
      <button
        className="px-4 py-2 bg-red-500 text-white rounded"
        onClick={context.decrement}
      >
        -
      </button>
      <span className="text-xl font-mono">{context.count}</span>
      <button
        className="px-4 py-2 bg-green-500 text-white rounded"
        onClick={context.increment}
      >
        +
      </button>
    </div>
  );
}

// --------------------
// اتصال به دیتابیس واقعی
// --------------------
function DatabaseDemo() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [title, setTitle] = useState<string>("");
  const [content, setContent] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);

  // گرفتن پست‌ها از API Route
  const fetchPosts = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/posts");
      const data: Post[] = await res.json();
      setPosts(data);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  // ذخیره پست جدید
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await fetch("/api/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, content }),
      });
      setTitle("");
      setContent("");
      fetchPosts(); // بارگذاری مجدد پست‌ها
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="space-y-4">
      <form onSubmit={handleSubmit} className="flex flex-col gap-2 max-w-md">
        <input
          type="text"
          placeholder="عنوان"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="border px-2 py-1 rounded"
          required
        />
        <textarea
          placeholder="محتوا"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="border px-2 py-1 rounded"
          required
        />
        <button
          type="submit"
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          ذخیره پست
        </button>
      </form>

      {loading ? (
        <p>در حال بارگذاری...</p>
      ) : (
        <ul className="space-y-2">
          {posts.map((post, idx) => (
            <li key={idx} className="border p-2 rounded shadow">
              <p className="font-semibold">
                {post.title}{" "}
                <span className="text-sm text-gray-500">({post.source})</span>
              </p>
              <p>{post.content}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
