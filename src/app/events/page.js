"use client";

import { useEffect, useState } from "react";
import EventCard from "@/components/EventCard";
import { apiFetch } from "@/lib/api";
import { eventTypes } from "@/lib/events";
import EventGridSkeleton from "@/components/EventGridSkeleton";

export default function EventsPage() {
  const [events, setEvents] = useState(null);
  const [error, setError] = useState("");

    const [search, setSearch] = useState("");
  const [type, setType] = useState("");

  useEffect(() => {
    let ignore = false;
    const timer = setTimeout(async () => {
      try {
        const params = new URLSearchParams({ search, type });
        const data = await apiFetch(`/events?${params}`);
        if (!ignore) {
          setEvents(data);
          setError("");
        }
      } catch (err) {
        if (!ignore) setError(err.message);
      }
    }, 400);

    return () => {
      ignore = true;
      clearTimeout(timer);
    };
  }, [search, type]);

  return (
    <main className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="mb-8 text-center text-3xl font-bold">Upcoming Events</h1>
      <div className="mb-8 flex flex-col gap-3 sm:flex-row">
        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by title" aria-label="Search by title" className="input w-full" />
        <select value={type} onChange={(e) => setType(e.target.value)} aria-label="Event type" className="select w-full sm:w-60">
          <option value="">All categories</option>
          {eventTypes.map((item) => <option key={item}>{item}</option>)}
        </select>
      </div>
      {error ? (
        <p className="text-center text-error">{error}</p>
      ) : !events ? (
        <EventGridSkeleton />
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