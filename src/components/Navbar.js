import Link from "next/link";
import { FaHandsHelping } from "react-icons/fa";
import { site } from "@/lib/site";
import ThemeToggle from "./Themetoggle";
import UserMenu from "./UserMenu";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-base-300 bg-base-100">
      <nav className="navbar mx-auto max-w-6xl px-4">
        <div className="flex-1">
          <Link href="/" className="flex items-center gap-1 sm:gap-2 text-lg sm:text-2xl font-bold text-primary">
            <FaHandsHelping />
            {site.name}
          </Link>
        </div>
        <div className="flex items-center gap-1 sm:gap-2">
          <Link href="/events" className="btn btn-ghost btn-sm">
            <span className="hidden sm:inline">Upcoming</span> Events
          </Link>
          <ThemeToggle/>
          <UserMenu href="/login" className="btn btn-primary btn-sm">
            Login
          </UserMenu>
        </div>
      </nav>
    </header>
  );
}