"use client";

import { useEffect, useState } from "react";
import EventGrid from "./EventGrid";
import EventGridSkeleton from "./EventGridSkeleton";
import SectionHeading from "./SectionHeading";
import { apiFetch } from "@/lib/api";

export default function RecentEvents() {
  const [events, setEvents] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    apiFetch("/recent-events").then(setEvents).catch((err) => setError(err.message));
  }, []);

  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <SectionHeading>Recent Upcoming Events</SectionHeading>

      {error ? (
        <p className="text-center text-error">{error}</p>
      ) : !events ? (
        <EventGridSkeleton />
      ) : events.length === 0 ? (
        <p className="text-center">No upcoming events yet.</p>
      ) : (
        <EventGrid events={events} />
      )}
    </section>
  );
}