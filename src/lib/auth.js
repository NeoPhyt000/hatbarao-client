import { betterAuth } from "better-auth";
import { APIError, createAuthMiddleware } from "better-auth/api";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { MongoClient } from "mongodb";
import { validatePassword } from "./validatePassword";
import { jwt } from "better-auth/plugins";
import { attachDatabasePool } from "@vercel/functions";

const client = new MongoClient(process.env.MONGODB_URI);
attachDatabasePool(client);

let connecting;
export function connectDB() {
  connecting ??= client.connect().catch((error) => {
    connecting = undefined;
    throw error;
  });
  return connecting;
}
const db = client.db("hatbarao");

export const auth = betterAuth({
  database: mongodbAdapter(db, { client }),
  emailAndPassword: { enabled: true, minPasswordLength: 6 },
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    },
  },
  hooks: {
    before: createAuthMiddleware(async (ctx) => {
      if (ctx.path !== "/sign-up/email") return;
      const message = validatePassword(ctx.body?.password);
      if (message) throw new APIError("BAD_REQUEST", { message });
    }),
  },
   plugins: [jwt()],
});