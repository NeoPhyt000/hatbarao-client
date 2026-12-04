"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import EventCard from "@/components/EventCard";
import { apiFetch } from "@/lib/api";
import EventGridSkeleton from "@/components/EventGridSkeleton";

export default function JoinedEventsPage() {
  const [events, setEvents] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    apiFetch("/joined-events", { auth: true })
      .then(setEvents)
      .catch((err) => setError(err.message));
  }, []);

  return (
    <main className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="mb-8 text-center text-3xl font-bold">Joined Events</h1>
      {error ? (
        <p className="text-center text-error">{error}</p>
      ) : !events ? (
        <EventGridSkeleton />
      ) : events.length === 0 ? (
        <p className="text-center">
          You have not joined any event yet. <Link href="/events" className="link link-primary">Explore events</Link>
        </p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {events.map((event) => <EventCard key={event._id} event={event} />)}
        </div>
      )}
    </main>
  );
}