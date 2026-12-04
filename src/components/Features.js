import SectionHeading from "./SectionHeading";

const features = [
  { icon: "📅", title: "Create Events", text: "Plan a social drive and publish it in a few minutes." },
  { icon: "🔎", title: "Discover Nearby", text: "Search upcoming events by title and category." },
  { icon: "🤝", title: "Join and Track", text: "Join with one click and keep your events in one place." },
];

export default function Features() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <SectionHeading>What You Can Do</SectionHeading>
      <div className="grid gap-6 md:grid-cols-3">
        {features.map((feature) => (
          <div key={feature.title} className="card h-full border border-base-300">
            <div className="card-body items-center text-center">
              <span className="text-4xl">{feature.icon}</span>
              <h3 className="card-title">{feature.title}</h3>
              <p className="leading-relaxed">{feature.text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}