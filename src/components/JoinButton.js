"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { apiFetch } from "@/lib/api";
import { authClient } from "@/lib/auth-client";

export default function JoinButton({ eventId }) {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const [joined, setJoined] = useState(false);
  const [loading, setLoading] = useState(false);
  const email = session?.user.email;

  useEffect(() => {
    if (!email) return;
    apiFetch(`/joined-events/${eventId}`, { auth: true })
      .then((result) => setJoined(result.joined))
      .catch((error) => toast.error(error.message));
  }, [email, eventId]);

  const handleJoin = async () => {
    if (!session) return router.push(`/login?redirect=/events/${eventId}`);

    setLoading(true);
    try {
      await apiFetch(`/joined-events/${eventId}`, { method: "POST", auth: true });
      setJoined(true);
      toast.success("You joined the event");
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  const alreadyJoined = Boolean(email) && joined;

  return (
    <button onClick={handleJoin} disabled={isPending || loading || alreadyJoined} className="btn btn-primary mt-8 w-full">
      {alreadyJoined ? "Already Joined" : loading ? "Joining..." : "Join Event"}
    </button>
  );
}