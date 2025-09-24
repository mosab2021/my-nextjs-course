import prisma from "@/lib/postgres";

export const revalidate = 30; // ⏱ هر 30 ثانیه یکبار آپدیت میشه

export default async function ISRPage() {
  const posts = await prisma.post.findMany();

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">📌 ISR - Incremental Static Regeneration</h1>
      <ul className="space-y-2">
        {posts.map((p) => (
          <li key={p.id} className="p-3 bg-yellow-100 rounded">
            <strong>{p.title}</strong> - {p.content}
          </li>
        ))}
      </ul>
      <p className="mt-4 text-sm text-gray-500">
        ⏱ هر 30 ثانیه یکبار این صفحه ری‌جنریت میشه.
      </p>
    </div>
  );
}
