# MatchFinder

Gaming matchmaking MVP for CS2, Valorant and Dota 2.

## Project structure
- `client/` — HTML, CSS and JavaScript frontend.
- `server/src/routes/` — route definitions.
- `server/src/controllers/` — request handlers.
- `server/src/models/` — in-memory matches array and data functions.
- `server/src/middleware/` — request logger and ID validation.
- `server/src/app.js` — Express app configuration.
- `server/src/server.js` — starts the HTTP server.

## Install
```bash
cd server
npm ci
```
If `package-lock.json` does not exist yet, run `npm install` once to generate it.

## Run
```bash
npm run dev
```

## Assignment compliance note
The assignment requires each team member to write and commit their own first version of server code. The backend files in this scaffold intentionally contain TODO markers rather than a completed implementation. After both members commit their first versions, use review/refactoring assistance as allowed by the assignment.

The client expects:
- `GET /api/matches` to return a JSON array.
- `POST /api/matches` to accept `title`, `game`, `playersNeeded`, `skillLevel`, `contact`.
- `DELETE /api/matches/:id` to delete a match.
- The assignment additionally requires `GET /:id`, `PUT /:id`, validation, status codes, logger, 404 and error middleware.
