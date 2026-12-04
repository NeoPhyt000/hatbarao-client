"use client";

import { useEffect, useState } from "react";
import EventCard from "@/components/EventCard";
import { apiFetch } from "@/lib/api";

export default function EventsPage() {
  const [events, setEvents] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    apiFetch("/events").then(setEvents).catch((err) => setError(err.message));
  }, []);

  return (
    <main className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="mb-8 text-center text-3xl font-bold">Upcoming Events</h1>
      {error ? (
        <p className="text-center text-error">{error}</p>
      ) : !events ? (
        <span className="loading loading-spinner loading-lg mx-auto block" />
      ) : events.length === 0 ? (
        <p className="text-center">No upcoming events found.</p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {events.map((event) => <EventCard key={event._id} event={event} />)}
        </div>
      )}
    </main>
  );
}