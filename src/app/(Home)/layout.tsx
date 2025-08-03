import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "../globals.css";

import LoginButton from "@/components/login-button";
import Link from "next/link";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "To-do App",
  description: "A simple to-do application built with Next.js",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="container bg-white min-h-screen text-gray-900">
      <header className="header mb-8">
        <Link href={'/'} className="text-3xl font-bold">To-do Web</Link>
        <LoginButton />
      </header>
      <main className="main">
        <section className="section">
          {children}
        </section>
      </main>
      <footer className="footer mt-8 text-center">
        <p className="text-sm text-gray-500">
          &copy; {new Date().getFullYear()} To-do App. All rights reserved.
        </p>
      </footer>
    </div>
  );
}

