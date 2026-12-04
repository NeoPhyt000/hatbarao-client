import Link from "next/link";

const stats = [
  { value: "500+", label: "Volunteers" },
  { value: "120+", label: "Events Organized" },
  { value: "25+", label: "Neighbourhoods" },
];

export default function Banner() {
  return (
    <section className="bg-gradient-to-br from-primary/20 to-secondary/20 px-4 py-20 text-center">
      <h1 className="mx-auto max-w-3xl text-4xl font-bold md:text-5xl">
        Lend a hand, change your neighbourhood
      </h1>
      <p className="mx-auto mt-4 max-w-xl leading-relaxed">
        Organize clean-ups, plantation drives and donation campaigns, or join one happening near you.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/events" className="btn btn-primary">Explore Upcoming Events</Link>
        <Link href="/create-event" className="btn btn-outline btn-primary">Create Event</Link>
      </div>
      <div className="mx-auto mt-12 grid max-w-2xl grid-cols-3 gap-4">
        {stats.map((stat) => (
          <div key={stat.label} className="rounded-box bg-base-100 p-4 shadow-sm">
            <p className="text-2xl font-bold text-primary">{stat.value}</p>
            <p className="text-sm">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}