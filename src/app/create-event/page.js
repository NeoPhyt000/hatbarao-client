"use client";

import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import EventForm from "@/components/EventForm";
import { apiFetch } from "@/lib/api";


export default function CreateEventPage() {
  const router = useRouter();

  const createEvent = async (data) => {
    await apiFetch("/events", { method: "POST", body: data, auth: true });
    toast.success("Event created successfully");
    router.push("/events");
  };

  return (
    <main className="mx-auto max-w-xl px-4 py-12">
      <h1 className="mb-6 text-center text-3xl font-bold">Create Event</h1>
      <EventForm onSubmit={createEvent} buttonText="Publish Event" />
    </main>
  );
}