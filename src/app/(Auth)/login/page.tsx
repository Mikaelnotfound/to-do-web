import Link from "next/link";
import Input from "@/components/input";

export default function Login() {
  return (
    <>
      <form className="space-y-4 w-full max-w-sm">
        <h1 className="text-3xl font-bold mb-4">Login</h1>
        <div>
          <label htmlFor="username" className="block text-lg font-medium text-gray-700">
            Username
          </label>
          <Input type="text" id="Username" placeholder="username..." required />

        </div>
        <div>
          <label htmlFor="password" className="block text-lg font-medium text-gray-700">
            Password
          </label>
          <Input type="password" id="Password" placeholder="password..." required />
        </div>
        <button
          type="submit"
          className="w-full bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Login
        </button>
        <p className="text-lg text-gray-500 mt-2">
          Don't have an account? <Link href="/register" className="text-blue-500 hover:underline">Register</Link>
        </p>
      </form>
    </>
  );
}