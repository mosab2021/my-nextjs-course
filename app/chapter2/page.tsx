/**
 * فصل ۲: مسیرها و رندرینگ
 *
 * اهداف:
 * - آشنایی با مسیرهای استاتیک
 * - نمایش داده ثابت
 */
import Counter from "./Counter";

export default function Chapter2() {
  return (
    <div className="max-w-3xl mx-auto bg-white p-6 rounded-xl shadow-md mt-10">
      <h1 className="text-3xl font-bold mb-4 text-blue-600">
        فصل ۲: مسیرها و رندرینگ
      </h1>
      <Counter />
      <p className="mb-4 text-gray-700">
        این صفحه یک مسیر استاتیک است. یعنی URL آن همیشه ثابت است:
      </p>

      <div className="p-4 bg-gray-100 rounded text-gray-900">
        <p className="text-lg font-medium">URL: /chapter2</p>
      </div>

      <p className="mt-4 text-gray-500">
        ✅ نکته: فایل <code className="bg-gray-200 px-1 rounded">page.tsx</code> داخل هر پوشه یک مسیر استاتیک ایجاد می‌کند.
      </p>
    </div>
  );
}
