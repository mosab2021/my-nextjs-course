/**
 * مسیر داینامیک: [id]
 * URL نمونه: /chapter2/posts/1
 */

interface PageProps {
  params: {
    id: string;
  };
}

export default function PostPage({ params }: PageProps) {
  const { id } = params;

  return (
    <div className="max-w-3xl mx-auto bg-white p-6 rounded-xl shadow-md mt-10">
      <h1 className="text-2xl font-bold mb-4 text-purple-600">
        پست داینامیک #{id}
      </h1>

      <p className="text-gray-700 mb-2">
        این صفحه با مسیر داینامیک ساخته شده است.
      </p>

      <p className="text-gray-500 text-sm">
        URL نمونه: <code className="bg-gray-200 px-1 rounded">/chapter2/posts/{id}</code>
      </p>
    </div>
  );
}
