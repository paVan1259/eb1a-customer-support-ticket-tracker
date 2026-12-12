# SupportDesk — EB1A Experts Full Stack Intern Assignment

A full-stack customer support ticket tracker with agent and customer roles. Built with React, Vite, Node.js, Express, MongoDB and Mongoose.

## Features
- Customer registration and login; seeded agent login.
- JWT authentication and bcrypt password hashing.
- Role-based authorization: agents manage all tickets; customers access only their own.
- Create, list, view, update and assign tickets.
- Ticket workflow: Open → In Progress → Awaiting Customer → Resolved → Closed.
- Priority and category filters, text search, assignee filter and pagination.
- Ticket comments and timestamped activity/status history.
- Dashboard summary counts by status, priority and category.
- Responsive dashboard, ticket detail and create-ticket pages.
- Helmet, rate limiting, validation and database indexes.

## Requirements
Node.js 18.18+ (Node 20 LTS recommended), npm, and MongoDB local or Atlas.

## Run locally
1. Start MongoDB or prepare a MongoDB Atlas URI.
2. Backend: `cd server && npm install && cp .env.example .env`; configure `MONGODB_URI` and a long random `JWT_SECRET`, then run `npm run seed` (optional) and `npm run dev`.
3. Frontend in another terminal: `cd client && npm install && cp .env.example .env && npm run dev`.
4. Open `http://localhost:5173`. API health check: `http://localhost:5000/api/health`.

## Demo accounts
After running the seed script, both accounts use password `DemoPass123!`:
- Agent: `agent@eb1a.demo`
- Customer: `customer@eb1a.demo`

Public registration always creates customers. Agent accounts are provisioned through the seed/admin process.

## API
All endpoints are prefixed `/api`; protected endpoints require `Authorization: Bearer <token>`.

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| POST | `/auth/register` | Public | Register customer |
| POST | `/auth/login` | Public | Login |
| GET | `/auth/me` | Authenticated | Current user |
| GET | `/tickets` | Authenticated | List (customer-scoped) |
| POST | `/tickets` | Authenticated | Create ticket |
| GET | `/tickets/:id` | Authenticated | Ticket detail (ownership checked) |
| PATCH | `/tickets/:id` | Agent | Update fields / assign agent |
| POST | `/tickets/:id/comments` | Authenticated | Add comment (ownership checked) |
| GET | `/tickets/stats` | Authenticated | Dashboard counts |
| GET | `/tickets/agents` | Agent | List assignable agents |

List filters: `status`, `priority`, `category`, `assignee`, `search`, `page`, `limit`.

## Data model
- **User**: name, unique email, password hash, role (`agent` or `customer`).
- **Ticket**: title, description, customer reference and contact snapshot, priority, status, category, assigned-agent reference, history, comments and timestamps.
- Indexes support customer chronological listing, common filters and text search.

## Design decisions and trade-offs
MongoDB/Mongoose supports quick iteration and nested ticket history/comments. Customer and agent relationships use references; customer name/email are snapshotted on each ticket. The API enforces customer ownership on list/detail/comment boundaries. Public registration is customer-only; agent creation is restricted to provisioning. Lists are paginated and capped at 50. History is embedded for assignment scale; a larger system could use a dedicated audit collection and transactional writes.

This is an assignment-sized implementation, not a production deployment. Further production work would include email verification, password reset, stronger request validation, CSRF strategy if using cookies, audit retention, automated tests, observability and deployment secrets management.

## Improvements with more time
1. Add API integration and frontend component tests.
2. Add admin provisioning and team/permission management.
3. Separate public replies from private internal notes.
4. Add attachment uploads, notifications and SLA tracking.
5. Add structured logging, API versioning and CI/CD.
6. Improve analytics with date ranges and charts.

## Before submission
Never commit `.env`. Replace demo secrets before deployment, run both roles locally, and run `npm run build` inside `client`. Capture screenshots after local verification. Do not use demo credentials in a public deployment.
