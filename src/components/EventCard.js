import Link from "next/link";
import { formatDate } from "@/lib/events";

export default function EventCard({ event }) {
  return (
    <div className="card h-full border border-base-300 bg-base-100 shadow-sm">
      <figure>
        <img src={event.thumbnail} alt={event.title} className="h-48 w-full object-cover" />
      </figure>
      <div className="card-body">
        <span className="badge badge-primary">{event.eventType}</span>
        <h2 className="card-title line-clamp-2">{event.title}</h2>
        <p>📍 {event.location}</p>
        <p>📅 {formatDate(event.eventDate)}</p>
        <div className="card-actions mt-auto">
          <Link href={`/events/${event._id}`} className="btn btn-primary w-full">View Event</Link>
        </div>
      </div>
    </div>
  );
}