'use client';

import Link from "next/link";
import LoginButton from "../login-button";
import { useState } from "react";
import Sidebar from "../sidebar";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="header mb-8 select-none bg-white flex justify-between items-center p-4">
      <Link href="/" className="text-2xl font-bold whitespace-nowrap">
        To-do Web
      </Link>

      <nav className="hidden md:flex">
        <ul className="flex space-x-9 font-bold">
          <li>
            <Link href="/" className="whitespace-nowrap">Home</Link>
          </li>
          <li>
            <Link href="/application/my-lists" className="whitespace-nowrap">My Lists</Link>
          </li>
          <li>
            <Link href="/application/my-lists/form-todo" className="whitespace-nowrap">Create List</Link>
          </li>
        </ul>
      </nav>

      <div className="hidden md:flex">
        <LoginButton />
      </div>

      <div className="md:hidden">
        <button onClick={() => setIsMenuOpen(true)}>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7"></path>
          </svg>
        </button>
      </div>

      <Sidebar isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)}>
        <nav className="flex flex-col h-full justify-between">
          <ul className="flex flex-col items-center space-y-4 py-4 font-bold">
            <li><Link href="/" onClick={() => setIsMenuOpen(false)}>Home</Link></li>
            <li><Link href="/application/my-lists" onClick={() => setIsMenuOpen(false)}>My Lists</Link></li>
            <li><Link href="/application/my-lists/form-todo" onClick={() => setIsMenuOpen(false)}>Create List</Link></li>
          </ul>
          <div className="my-4 border-t border-gray-300">
            <LoginButton />
          </div>
        </nav>
      </Sidebar>
    </header>
  );
}