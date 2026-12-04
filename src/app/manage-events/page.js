"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { apiFetch } from "@/lib/api";
import { formatDate } from "@/lib/events";
import EditEventButton from "@/components/EditEventButton";
import DeleteEventButton from "@/components/DeleteEventButton";


export default function ManageEventsPage() {
  const [events, setEvents] = useState(null);
  const [error, setError] = useState("");

  const loadEvents = useCallback(() => {
    apiFetch("/my-events", { auth: true })
      .then(setEvents)
      .catch((err) => setError(err.message));
  }, []);

  useEffect(() => {
    loadEvents();
  }, [loadEvents]);

  return (
    <main className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="mb-8 text-center text-3xl font-bold">Manage Events</h1>
      {error ? (
        <p className="text-center text-error">{error}</p>
      ) : !events ? (
        <span className="loading loading-spinner loading-lg mx-auto block" />
      ) : events.length === 0 ? (
        <p className="text-center">
          You have not created any event yet. <Link href="/create-event" className="link link-primary">Create one</Link>
        </p>
      ) : (
        <div className="overflow-x-auto">
          <table className="table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Date</th>
                <th>Location</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {events.map((event) => (
                <tr key={event._id}>
                  <td>{event.title}</td>
                  <td>{formatDate(event.eventDate)}</td>
                  <td>{event.location}</td>
                  <td>
                    <div className="flex gap-2">
                      <Link href={`/events/${event._id}`} className="btn btn-sm">View</Link>
                      <EditEventButton event={event} onDone={loadEvents} />
                      <DeleteEventButton event={event} onDone={loadEvents} />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </main>
  );
}