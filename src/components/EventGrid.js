import EventCard from "./EventCard";

export default function EventGrid({ events }) {
  return (
    <div className="flex flex-wrap justify-center gap-6">
      {events.map((event) => (
        <div key={event._id} className="w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]">
          <EventCard event={event} />
        </div>
      ))}
    </div>
  );
}