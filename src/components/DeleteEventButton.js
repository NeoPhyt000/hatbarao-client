"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { apiFetch } from "@/lib/api";

export default function DeleteEventButton({ event, onDone }) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleDelete = async () => {
    setLoading(true);
    try {
      await apiFetch(`/events/${event._id}`, { method: "DELETE", auth: true });
      toast.success("Event deleted");
      setOpen(false);
      onDone();
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <button onClick={() => setOpen(true)} className="btn btn-error btn-sm">Delete</button>
      {open && (
        <div className="modal modal-open" role="dialog">
          <div className="modal-box">
            <h3 className="text-xl font-bold">Delete this event?</h3>
            <p className="py-4">{event.title} will be removed permanently.</p>
            <div className="modal-action">
              <button onClick={() => setOpen(false)} className="btn">Cancel</button>
              <button onClick={handleDelete} disabled={loading} className="btn btn-error">
                {loading ? "Deleting..." : "Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}