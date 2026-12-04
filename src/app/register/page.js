"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";
import { validatePassword } from "@/lib/validatePassword";

export default function RegisterPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target));
    if (!data.name.trim()) return toast.error("Name is required");
    const message = validatePassword(data.password);
    if (message) return toast.error(message);

    setLoading(true);
    const { error } = await authClient.signUp.email({
      name: data.name.trim(),
      email: data.email,
      password: data.password,
      image: data.image,
    });
    setLoading(false);

    if (error) return toast.error(error.message || "Registration failed");
    toast.success("Registration successful");
    router.push("/");
  };

  return (
    <main className="mx-auto max-w-md px-4 py-12">
      <h1 className="mb-6 text-center text-3xl font-bold">Create an Account</h1>
      <form onSubmit={handleRegister} className="flex flex-col gap-4">
        <input name="name" placeholder="Full name" className="input w-full" required />
        <input name="email" type="email" placeholder="Email" className="input w-full" required />
        <input name="image" type="url" placeholder="Photo URL" className="input w-full" required />
        <input name="password" type="password" placeholder="Password" className="input w-full" required />
        <button className="btn btn-primary" disabled={loading}>
          {loading ? "Please wait..." : "Register"}
        </button>
      </form>
      <p className="mt-4 text-center">
        Already have an account? <Link href="/login" className="link link-primary">Login</Link>
      </p>
    </main>
  );
}