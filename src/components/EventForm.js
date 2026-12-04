"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { eventTypes, getTomorrow, validateEvent } from "@/lib/events";

export default function EventForm({ initialValues = {}, onSubmit, buttonText }) {
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;
    const data = Object.fromEntries(new FormData(e.target));
    const message = validateEvent(data);
    if (message) return toast.error(message);

    setLoading(true);
    try {
      await onSubmit(data);
      form.reset();
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <input name="title" placeholder="Event title" defaultValue={initialValues.title} className="input w-full" required />
      <select name="eventType" defaultValue={initialValues.eventType || ""} className="select w-full" required>
        <option value="" disabled>Select event type</option>
        {eventTypes.map((type) => <option key={type}>{type}</option>)}
      </select>
      <input name="location" placeholder="Location" defaultValue={initialValues.location} className="input w-full" required />
      <input name="eventDate" type="date" aria-label="Event date" defaultValue={initialValues.eventDate} onFocus={(e) => (e.target.min = getTomorrow())} className="input w-full" required />
      <input name="thumbnail" type="url" placeholder="Thumbnail image URL" defaultValue={initialValues.thumbnail} className="input w-full" required />
      <textarea name="description" placeholder="Description" defaultValue={initialValues.description} className="textarea h-32 w-full" required />
      <button className="btn btn-primary" disabled={loading}>
        {loading ? "Please wait..." : buttonText}
      </button>
    </form>
  );
}