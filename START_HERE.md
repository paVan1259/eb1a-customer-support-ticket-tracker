# Start here

1. Read `README.md`.
2. Install Node.js 20 LTS and start MongoDB (or prepare a MongoDB Atlas URI).
3. In `server`, copy `.env.example` to `.env`, configure the database URI and a strong JWT secret, then run `npm install`, `npm run seed`, and `npm run dev`.
4. In another terminal, in `client`, run `npm install`, copy `.env.example` to `.env`, and run `npm run dev`.
5. Open http://localhost:5173 and sign in using the demo credentials documented in README.

Never commit `.env` or use demo credentials in a public deployment.
