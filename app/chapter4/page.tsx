import Image from "next/image";

export default function Chapter4Page() {
  return (
    <main className="p-8 space-y-6">
      <h1 className="text-3xl font-bold">فصل ۴: استایل و UI</h1>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">استفاده از Tailwind CSS</h2>
        <p>
          Tailwind یک فریم‌ورک CSS کاربردی (Utility-First) است که به شما اجازه می‌دهد
          با کلاس‌های آماده، ظاهر سریع و واکنش‌گرا بسازید.
        </p>
        <div className="flex gap-4">
          <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition">
            دکمه آبی
          </button>
          <button className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 transition">
            دکمه سبز
          </button>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">بهینه‌سازی تصاویر با next/image</h2>
        <p>
          کامپوننت <code>Image</code> از Next.js به شما امکان می‌دهد تصاویر را بهینه‌سازی کرده
          و سرعت لود سایت را افزایش دهید.
        </p>
        <Image
          src="/nextjs-logo.png" // مسیر تصویر در پوشه public
          alt="Next.js Logo"
          width={300}
          height={150}
          className="rounded shadow-lg"
        />
      </section>
    </main>
  );
}
