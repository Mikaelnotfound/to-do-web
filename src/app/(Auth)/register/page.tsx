'use client';

import { useState } from 'react';
import Link from "next/link";
import Input from "@/components/input";

export default function Register() {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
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
      <form onSubmit={handlesubmit} className="w-full max-w-sm">
        <h1 className="text-3xl font-bold mb-6">Register</h1>
        <Input
          label="Username"
          type="text"
          id="Username"
          placeholder="username..."
          value={formData.username}
          onChange={handleChange}
          required />
        <Input
          label="Email"
          type="email"
          id="Email"
          placeholder="email..."
          value={formData.email}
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