import Link from "next/link";

export default function NotFound() {
  return (
    <main className="px-4 py-24 text-center">
      <h1 className="text-3xl font-bold text-primary">Page Not Found</h1>
      <p className="mt-3">The page you are looking for does not exist.</p>
      <Link href="/" className="btn btn-primary mt-6">Back to Home</Link>
    </main>
  );
}