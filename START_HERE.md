# Start here

1. Install Node.js 18+ (Node 20 LTS recommended) and MongoDB, or create a MongoDB Atlas database.
2. Open a terminal in `server`, run `npm install`, and copy `.env.example` to `.env`.
3. In `server/.env`, set your MongoDB URI, a long random `JWT_SECRET`, and a unique `DEMO_PASSWORD` of at least 12 characters.
4. In the server terminal, run `npm run seed`, then `npm run dev`.
5. Open a second terminal in `client`, run `npm install`, copy `.env.example` to `.env`, then run `npm run dev`.
6. Visit http://localhost:5173.
7. Sign in as `agent@eb1a.demo` or `customer@eb1a.demo` using the password you configured as `DEMO_PASSWORD`.

Agent users can create tickets for existing registered customers by email, assign agents, and update ticket status/priority. Customers can create and track their own tickets.

Never commit `.env`, and never use demo credentials in a public deployment.
