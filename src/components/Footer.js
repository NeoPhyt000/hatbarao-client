import Link from "next/link";
import { FaFacebook, FaGithub } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="border-t border-base-300 bg-base-200">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 md:grid-cols-3">
        <div>
          <h2 className="text-2xl font-bold text-primary">{site.name}</h2>
          <p className="mt-2">{site.tagline}</p>
        </div>
        <div className="flex flex-col gap-2">
          <h3 className="font-semibold">Quick Links</h3>
          <Link href="/" className="link link-hover">Home</Link>
          <Link href="/events" className="link link-hover">Upcoming Events</Link>
        </div>
        <div>
          <h3 className="font-semibold">Contact</h3>
          <p className="mt-2">Dhaka, Bangladesh</p>
          <p>hello@hatbarao.example</p>
          <div className="mt-3 flex gap-4 text-xl">
            <a href="https://facebook.com" aria-label="Facebook"><FaFacebook /></a>
            <a href="https://x.com" aria-label="X"><FaXTwitter /></a>
            <a href="https://github.com" aria-label="GitHub"><FaGithub /></a>
          </div>
        </div>
      </div>
      <p className="border-t border-base-300 py-4 text-center text-sm">
        ©2026 {site.name}. All rights reserved.
      </p>
    </footer>
  );
}