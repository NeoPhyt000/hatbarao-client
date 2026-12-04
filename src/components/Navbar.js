import Link from "next/link";
import { FaHandsHelping } from "react-icons/fa";
import { site } from "@/lib/site";
import ThemeToggle from "./ThemeToggle";
import UserMenu from "./UserMenu";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-base-300 bg-base-100">
      <nav className="mx-auto flex max-w-6xl items-center gap-1 px-2 py-3 sm:gap-2 sm:px-4">
        <div className="flex flex-1 justify-start">
          <Link href="/" className="flex items-center gap-1 text-lg font-bold text-primary sm:gap-2 sm:text-2xl">
            <FaHandsHelping />
            {site.name}
          </Link>
        </div>

        <Link href="/events" className="btn btn-ghost btn-sm px-2">
          <span className="hidden sm:inline">Upcoming</span> Events
        </Link>

        <div className="flex flex-1 items-center justify-end gap-1 sm:gap-2">
          <ThemeToggle />
          <UserMenu />
        </div>
      </nav>
    </header>
  );
}