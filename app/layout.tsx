import "./globals.css";
import Navbar from "../components/Navbar";

export const metadata = {
  title: "Next.js Course",
  description: "دوره فشرده Next.js",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fa" dir="rtl">
      <body className="bg-gray-100 text-gray-900">
        <Navbar />
        <main className="p-6">{children}</main>
      </body>
    </html>
  );
}
