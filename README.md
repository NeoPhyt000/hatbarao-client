echo "# hatbarao-client" >> README.md
git init
git add README.md
git commit -m "first commit"
# HatBarao

A community platform to create, discover and join social service events.

**Live Site:**  https://hatbarao-client.vercel.app

## Features
- Email/password and Google authentication
- Create, update and delete your own events
- Search upcoming events by title and filter by category
- Join events once and view them sorted by date
- JWT protected APIs and private routes
- Light and dark theme
- Profile update and loading skeletons
- Responsive design

## Tech Stack
Next.js, DaisyUI, Better Auth, Express, MongoDB

## Setup
1. Run `npm install`
2. Create `.env.local` with `MONGODB_URI`, `BETTER_AUTH_URL`, `BETTER_AUTH_SECRET`, `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `NEXT_PUBLIC_API_URL`
3. Start the server project, then run `npm run dev`