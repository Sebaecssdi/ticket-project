# IT Support Ticket Portal

A full-stack learning project for creating and listing IT support tickets.
The planned stack is Angular, Express, TypeScript, and PostgreSQL.

## Current status

The Express backend runs locally. `GET /health` returns `200 OK`
with `{"status":"ok"}`.

## Run the backend locally

From the repository root:

```bash
cd backend
npm ci
npx tsc
node server.js
```

In another terminal, check that the server responds:

```bash
curl -i http://localhost:3000/health
```

