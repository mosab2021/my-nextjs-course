/**
 * فصل ۱: مقدمات Next.js
 *
 * اهداف:
 * - آشنایی با ساختار پروژه
 * - ایجاد اولین صفحه در Next.js
 * - توضیح Pages و Routes
 */

export default function Chapter1() {
  return (
    <div className="max-w-3xl mx-auto bg-white p-6 rounded-xl shadow-md mt-10">
      {/* عنوان فصل */}
      <h1 className="text-3xl font-bold mb-4 text-blue-600">
        فصل ۱: مقدمات Next.js
      </h1>

      {/* توضیح کوتاه */}
      <p className="mb-4 text-gray-700">
        در این فصل، شما با ساختار پروژه Next.js و نحوه ایجاد صفحات آشنا خواهید شد.
        هر فایل داخل پوشه <code className="bg-gray-200 px-1 rounded">app</code> به
        صورت خودکار یک مسیر (Route) ایجاد می‌کند.
      </p>

      {/* لیست مسیرها */}
      <ul className="list-disc list-inside mb-4">
        <li>
          <code className="bg-gray-200 px-1 rounded">app/page.tsx</code> → صفحه اصلی سایت
        </li>
        <li>
          <code className="bg-gray-200 px-1 rounded">app/chapter1/page.tsx</code> → صفحه فصل ۱
        </li>
      </ul>

      {/* مثال ساده */}
      <p className="mb-4 text-gray-700">
        مثال: یک متن ساده با استایل Tailwind:
      </p>
      <div className="p-4 bg-gray-100 text-gray-900 rounded">
        <p className="text-lg font-medium">
          👋 این اولین کامپوننت شما در Next.js است!
        </p>
      </div>

      {/* نکته */}
      <p className="mt-4 text-sm text-gray-500">
        ✅ نکته: هر فایل جدید داخل پوشه <code>app</code> یک Route جدید ایجاد می‌کند و نیاز به تغییر فایل‌های دیگر نیست.
      </p>
    </div>
  );
}
