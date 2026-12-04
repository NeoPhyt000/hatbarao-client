"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import EventGrid from "@/components/EventGrid";
import EventGridSkeleton from "@/components/EventGridSkeleton";
import { apiFetch } from "@/lib/api";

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
      <h1 className="mb-8 text-center text-3xl font-bold text-primary">Joined Events</h1>

      {error ? (
        <p className="text-center text-error">{error}</p>
      ) : !events ? (
        <EventGridSkeleton />
      ) : events.length === 0 ? (
        <p className="text-center">
          You have not joined any event yet. <Link href="/events" className="link link-primary">Explore events</Link>
        </p>
      ) : (
        <EventGrid events={events} />
      )}
    </main>
  );
}