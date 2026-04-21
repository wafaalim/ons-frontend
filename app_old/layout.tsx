import "./globals.css";
import type { Metadata } from "next";
import Header from "../components/Header";

export const metadata: Metadata = {
  title: "Oman Neurosurgical Society",
  description:
    "Professional, non-profit organization advancing neurosurgical standards in Oman.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="min-h-dvh bg-white text-slate-900 antialiased">
        <Header />

        <main className="mx-auto max-w-6xl px-4 py-10">{children}</main>

        <footer className="border-t">
          <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-8 text-sm text-slate-600 md:flex-row md:items-center md:justify-between">
            <p>© {new Date().getFullYear()} Oman Neurosurgical Society (ONS)</p>
            <p className="text-slate-500">
              Built with Next.js + Strapi
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}