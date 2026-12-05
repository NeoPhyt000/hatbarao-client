// import { toNextJsHandler } from "better-auth/next-js";
// import { auth } from "@/lib/auth";

// export const { GET, POST } = toNextJsHandler(auth);

import { toNextJsHandler } from "better-auth/next-js";
import { auth, connectDB } from "@/lib/auth";

const handlers = toNextJsHandler(auth);

export async function GET(request) {
  await connectDB();
  return handlers.GET(request);
}

export async function POST(request) {
  await connectDB();
  return handlers.POST(request);
}