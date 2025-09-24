import prisma from "@/lib/postgres";

export const dynamic = "force-dynamic"; // ✅ برای SSR

export default async function SSRPage() {
  // گرفتن داده در سمت سرور (هر بار ریکوئست جدید)
  const posts = await prisma.post.findMany();

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">📌 SSR - Server Side Rendering</h1>
      <ul className="space-y-2">
        {posts.map((p) => (
          <li key={p.id} className="p-3 bg-blue-100 rounded">
            <strong>{p.title}</strong> - {p.content}
          </li>
        ))}
      </ul>
    </div>
  );
}
