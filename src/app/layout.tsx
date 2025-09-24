import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Global Trade Insights",
  description: "Analyzing international trade trends, exports, and imports worldwide.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900">
        <header className="bg-indigo-700 text-white p-5 shadow-md">
          <div className="container mx-auto flex justify-between items-center">
            <h1 className="text-2xl font-bold">🌍 Global Trade Insights</h1>
            <nav className="space-x-6">
              <a href="/" className="hover:underline">Home</a>
              <a href="/about" className="hover:underline">About</a>
              <a href="/contact" className="hover:underline">Contact</a>
            </nav>
          </div>
        </header>
        <main className="container mx-auto p-6">{children}</main>
        <footer className="bg-indigo-800 text-white text-center p-4 mt-10">
          <p>© 2025 Global Trade Insights | Powered by Next.js 15</p>
        </footer>
      </body>
    </html>
  );
}
