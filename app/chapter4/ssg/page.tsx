import prisma from "@/lib/postgres";

export const dynamic = "force-static"; // ✅ برای SSG

export default async function SSGPage() {
  // داده فقط موقع build گرفته میشه
  const posts = await prisma.post.findMany();

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">📌 SSG - Static Site Generation</h1>
      <ul className="space-y-2">
        {posts.map((p) => (
          <li key={p.id} className="p-3 bg-green-100 rounded">
            <strong>{p.title}</strong> - {p.content}
          </li>
        ))}
      </ul>
      <p className="mt-4 text-sm text-gray-500">
        🔄 این داده‌ها فقط یک‌بار موقع build گرفته شدند.
      </p>
    </div>
  );
}
