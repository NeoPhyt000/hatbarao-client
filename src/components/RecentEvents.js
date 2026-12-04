"use client";

import { useEffect, useState } from "react";
import EventCard from "./EventCard";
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
        <span className="loading loading-spinner loading-lg mx-auto block" />
      ) : events.length === 0 ? (
        <p className="text-center">No upcoming events yet.</p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {events.map((event) => <EventCard key={event._id} event={event} />)}
        </div>
      )}
    </section>
  );
}