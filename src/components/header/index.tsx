import Link from "next/link";
import LoginButton from "../login-button";

export default function Header() {
  return (
    <header className="header mb-8 select-none">
      <Link href="/" className="text-3xl font-bold">To-do Web</Link>
      <nav>
        <ul className="flex space-x-9 font-bold">
          <li><a href="/">Home</a></li>
          <li><a href="/application/my-lists">My Lists</a></li>
          <li><a href="/application/my-lists/form-todo">Create List</a></li>
        </ul>
      </nav>
      <LoginButton />
    </header>
  );
}