'use client';

import { useState } from 'react';
import Link from "next/link";
import Input from "@/components/input";

export default function Login() {
  const [formData, setFormData] = useState({
    username: "",
    password: ""
  });

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setFormData(prevData => ({
      ...prevData,
      [name]: value
    }));
  };

  const handlesubmit = (event: React.FormEvent) => {
    event.preventDefault();
    console.log("Form submitted");
    console.log(formData);
  }

  return (
    <>
      <form onSubmit={handlesubmit} className="space-y-4 w-full max-w-sm">
        <h1 className="text-3xl font-bold mb-4">Login</h1>
        <Input
          label="Username"
          type="text"
          id="Username"
          placeholder="username..."
          value={formData.username}
          onChange={handleChange}
          required />

        <Input
          label="Password"
          type="password"
          id="Password"
          placeholder="password..."
          value={formData.password}
          onChange={handleChange}
          required />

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
