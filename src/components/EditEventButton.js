"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import EventForm from "./EventForm";
import { apiFetch } from "@/lib/api";

export default function EditEventButton({ event, onDone }) {
  const [open, setOpen] = useState(false);

  const updateEvent = async (data) => {
    await apiFetch(`/events/${event._id}`, { method: "PATCH", body: data, auth: true });
    toast.success("Event updated");
    setOpen(false);
    onDone();
  };

  return (
    <>
      <button onClick={() => setOpen(true)} className="btn btn-primary btn-sm">Edit</button>
      {open && (
        <div className="modal modal-open" role="dialog">
          <div className="modal-box">
            <h3 className="mb-4 text-xl font-bold">Update Event</h3>
            <EventForm initialValues={event} onSubmit={updateEvent} buttonText="Save Changes" />
            <button onClick={() => setOpen(false)} className="btn btn-ghost mt-2 w-full">Cancel</button>
          </div>
        </div>
      )}
    </>
  );
}