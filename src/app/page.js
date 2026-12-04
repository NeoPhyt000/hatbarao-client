import { site } from "@/lib/site";

export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 p-6 text-center">
      <h1 className="text-4xl font-bold">{site.name}</h1>
      <p>{site.tagline}</p>
      <button className="btn btn-primary">Explore Events</button>
    </main>
  );
}