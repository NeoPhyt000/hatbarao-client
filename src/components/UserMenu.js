"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";

export default function UserMenu() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();

  useEffect(() => {
    if (session && sessionStorage.getItem("googleLogin")) {
      sessionStorage.removeItem("googleLogin");
      toast.success("Login successful");
    }
  }, [session]);

  if (isPending) return <div className="skeleton h-9 w-20" />;
  if (!session) return <Link href="/login" className="btn btn-primary btn-sm">Login</Link>;

  const { user } = session;
  const closeMenu = () => document.activeElement.blur();

  const handleLogout = async () => {
    const { error } = await authClient.signOut();
    if (error) return toast.error("Logout failed");
    toast.success("Logged out");
    router.push("/");
    router.refresh();
  };

  return (
    <div className="flex items-center gap-2">
      <div className="dropdown dropdown-end">
        <div tabIndex={0} role="button" title={user.name} className="avatar cursor-pointer">
          <div className="w-9 rounded-full bg-base-300">
            {user.image && <img src={user.image} alt={user.name} referrerPolicy="no-referrer" />}
          </div>
        </div>
        <ul tabIndex={0} className="menu dropdown-content z-50 mt-3 w-48 rounded-box bg-base-200 p-2 shadow">
          <li><Link href="/profile" onClick={closeMenu}>My Profile</Link></li>
          <li><Link href="/create-event" onClick={closeMenu}>Create Event</Link></li>
          <li><Link href="/manage-events" onClick={closeMenu}>Manage Events</Link></li>
          <li><Link href="/joined-events" onClick={closeMenu}>Joined Events</Link></li>
        </ul>
      </div>
      <button onClick={handleLogout} className="btn btn-outline btn-sm">Logout</button>
    </div>
  );
}