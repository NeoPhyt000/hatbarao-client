"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";

export default function ProfilePage() {
  const { data: session, isPending } = authClient.useSession();
  const [loading, setLoading] = useState(false);

  if (isPending || !session) return <div className="skeleton mx-auto my-12 h-64 w-full max-w-md" />;
  const { user } = session;

  const handleUpdate = async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target));
    if (!data.name.trim()) return toast.error("Name is required");

    setLoading(true);
    const { error } = await authClient.updateUser({ name: data.name.trim(), image: data.image });
    setLoading(false);

    if (error) return toast.error(error.message || "Update failed");
    toast.success("Profile updated");
  };

  return (
    <main className="mx-auto max-w-md px-4 py-12">
      <h1 className="mb-6 text-center text-3xl font-bold text-primary">My Profile</h1>
      {user.image && <img src={user.image} alt={user.name} referrerPolicy="no-referrer" className="mx-auto mb-4 h-24 w-24 rounded-full object-cover" />}
      <p className="mb-6 text-center">{user.email}</p>
      <form onSubmit={handleUpdate} className="flex flex-col gap-4">
        <input name="name" defaultValue={user.name} aria-label="Name" className="input w-full" required />
        <input name="image" type="url" defaultValue={user.image || ""} aria-label="Photo URL" placeholder="Photo URL" className="input w-full" required />
        <button className="btn btn-primary" disabled={loading}>
          {loading ? "Saving..." : "Update Profile"}
        </button>
      </form>
    </main>
  );
}