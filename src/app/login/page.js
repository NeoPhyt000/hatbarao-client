"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";
import { FaGoogle } from "react-icons/fa";
import { authClient } from "@/lib/auth-client";
import { getRedirect } from "@/lib/redirect";

export default function LoginPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target));

    setLoading(true);
    const { error } = await authClient.signIn.email({
      email: data.email,
      password: data.password,
    });
    setLoading(false);

    if (error) return toast.error(error.message || "Login failed");
    toast.success("Login successful");
    router.push(getRedirect());
  };

  const handleGoogle = async () => {
    sessionStorage.setItem("googleLogin", "1");
    const { error } = await authClient.signIn.social({
      provider: "google",
      callbackURL: getRedirect(),
    });
    if (error) {
      sessionStorage.removeItem("googleLogin");
      toast.error(error.message || "Google login failed");
    }
  };

  return (
    <main className="mx-auto max-w-md px-4 py-12">
      <h1 className="mb-6 text-center text-3xl font-bold">Welcome Back</h1>
      <form onSubmit={handleLogin} className="flex flex-col gap-4">
        <input name="email" type="email" placeholder="Email" className="input w-full" required />
        <input name="password" type="password" placeholder="Password" className="input w-full" required />
        <button className="btn btn-primary" disabled={loading}>
          {loading ? "Please wait..." : "Login"}
        </button>
      </form>
      <button onClick={handleGoogle} className="btn btn-outline mt-4 w-full">
        <FaGoogle /> Continue with Google
      </button>
      <p className="mt-4 text-center">
        New here? <Link href="/register" className="link link-primary">Register</Link>
      </p>
    </main>
  );
}