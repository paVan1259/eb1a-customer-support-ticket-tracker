# SupportDesk — EB1A Experts Full Stack Intern Assignment

A full-stack Customer Support Ticket Tracker with separate Agent and Customer access. Built using React, Vite, Node.js, Express and MongoDB.

## Implemented features
- Customer registration and login using JWT; passwords are hashed with bcrypt.
- Role-based access: agents can see/manage all tickets; customers can see only tickets linked to their account.
- Create, list, view and update tickets.
- Agents can create tickets for an existing registered customer by email, assign/reassign agents, and update status and priority.
- Ticket fields: title, description, customer name/email, priority, status, category, assigned agent and timestamps.
- Search and filters for status, priority, category and assignee.
- Paginated ticket list.
- Comments and ticket status/change history.
- Dashboard total and status counts.
- API security middleware, rate limiting on authentication routes, and database indexes.

## Requirements
- Node.js 18+ (Node 20 LTS recommended)
- npm
- MongoDB local instance or MongoDB Atlas connection string

## Setup
1. Clone this repository.
2. Start MongoDB or create a MongoDB Atlas database.
3. Configure the backend:
   ```bash
   cd server
   npm install
   cp .env.example .env
   ```
4. Edit `server/.env`: set `MONGODB_URI`, a long random `JWT_SECRET`, and a unique `DEMO_PASSWORD` of at least 12 characters.
5. Seed demo users and sample tickets:
   ```bash
   npm run seed
   ```
6. Start the backend:
   ```bash
   npm run dev
   ```
7. In a second terminal, configure and start the frontend:
   ```bash
   cd client
   npm install
   cp .env.example .env
   npm run dev
   ```
8. Open http://localhost:5173. Backend health endpoint: http://localhost:5000/api/health.

## Demo accounts
The seed script creates:
- Agent: `agent@eb1a.demo`
- Customer: `customer@eb1a.demo`

Both use the password you set in `DEMO_PASSWORD` in your local `server/.env`. Do not commit that file or share the demo password publicly.

Public registration creates customer accounts only. Agent creation is intentionally restricted to the seed/provisioning process.

## API overview
All endpoints are prefixed with `/api`. Protected routes require `Authorization: Bearer <token>`.

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| POST | `/auth/register` | Public | Register a customer |
| POST | `/auth/login` | Public | Login |
| GET | `/auth/me` | Authenticated | Current user |
| GET | `/tickets` | Authenticated | List tickets (customer-scoped) |
| POST | `/tickets` | Authenticated | Create a ticket |
| GET | `/tickets/:id` | Authenticated | Ticket details (ownership checked) |
| PATCH | `/tickets/:id` | Agent | Update fields and assignment |
| POST | `/tickets/:id/comments` | Authenticated | Add a comment (ownership checked) |
| GET | `/tickets/stats` | Authenticated | Dashboard counts |
| GET | `/tickets/agents` | Agent | List agents for assignment |

Ticket list query parameters: `status`, `priority`, `category`, `assignee`, `search`, `page`, and `limit`.

## Data model
- **User:** name, unique email, password hash, role (`agent` or `customer`).
- **Ticket:** title, description, customer reference and contact snapshot, priority, status, category, assigned-agent reference, comments, history and timestamps.

## Design decisions and trade-offs
MongoDB/Mongoose allows the ticket workflow and its history/comments to be developed with a compact document model. User relationships are stored as references. Customer name and email are also snapshotted onto tickets for display. The API applies customer scoping to list/detail/comment operations and only agents can update ticket assignment or workflow fields. Lists are paginated with a maximum page size of 50.

## Improvements with more time
- Add automated backend integration tests and frontend component tests.
- Add a dedicated admin role and agent provisioning UI.
- Add separate private internal notes, file attachments and email notifications.
- Add SLA tracking, richer analytics and date-range filters.
- Add CI/CD, structured logging and deployment configuration.

## Security notes
Never commit `.env`. Use a unique random JWT secret and demo password. The seeded demo accounts are for local evaluation only; change credentials before any public deployment.
