"use client";

import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api";
import { formatDate } from "@/lib/events";

export default function EventDetailsPage() {
  const { id } = useParams();
  const [event, setEvent] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    apiFetch(`/events/${id}`).then(setEvent).catch((err) => setError(err.message));
  }, [id]);

  if (error) return <p className="py-20 text-center text-error">{error}</p>;
  if (!event) return <span className="loading loading-spinner loading-lg mx-auto my-20 block" />;

  return (
    <main className="mx-auto max-w-3xl px-4 py-12">
      <img src={event.thumbnail} alt={event.title} className="h-80 w-full rounded-box object-cover" />
      <span className="badge badge-primary mt-6">{event.eventType}</span>
      <h1 className="mt-3 text-3xl font-bold">{event.title}</h1>
      <p className="mt-3">📍 {event.location}</p>
      <p>📅 {formatDate(event.eventDate)}</p>
      <p>👤 Organized by {event.creatorName}</p>
      <p className="mt-6 whitespace-pre-line leading-relaxed">{event.description}</p>
    </main>
  );
}