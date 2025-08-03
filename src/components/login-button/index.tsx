import Link from "next/link";

export default function LoginButton() {
  return (
    <Link  href={'/login'} className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
      Login
    </Link>
  );
}