import Link from "next/link";
import Input from "@/components/input";

export default function Register() {
  return (
    <>
      <form method="POST" className="w-full max-w-sm">
        <h1 className="text-3xl font-bold mb-6">Register</h1>
        <label htmlFor="Username"
          className="block text-lg font-medium text-gray-700">
          Username:
        </label>
        <Input type="text" id="Username" placeholder="username..." required />

        <label htmlFor="Email"
          className="block text-lg font-medium mt-4 text-gray-700">
          Email:
        </label>
        <Input type="email" id="Email" placeholder="email..." required />

        <label htmlFor="Password"
          className="block text-lg font-medium mt-4 text-gray-700">
          Password:
        </label>
        <Input type="password" id="Password" placeholder="password..." required />

        <button type="submit"
          className="mt-6 w-full bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
          Register
        </button>
        <p className="text-lg text-gray-500 mt-2">
          Already have an account? <Link href="/login" className="text-blue-500 hover:underline">Login</Link>
        </p>
      </form>
    </>
  );
}