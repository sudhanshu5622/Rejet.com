# ReJET - R&D Repairing & Component Tracking

Phase 2 foundation: authentication, role-based panels, layouts, login. Later phases add inward, repair, outward, search, reports and live updates.

## Structure
```
rejet/
  services/   Express + MongoDB API  (src/{config,controllers,middleware,models,routes,utils})
  frontend/   React + Vite + Tailwind
```
This is a new project beside the HostelHub code; nothing in HostelHub is modified.

## 1. MongoDB
Use **MongoDB Atlas** (replica set included), or a local single-node replica set (needed later for transactions):
```
mongod --dbpath ./data --replSet rs0
mongosh --eval "rs.initiate()"
```

## 2. Backend
```
cd services
cp .env.example .env        # then edit .env
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"   # paste as JWT_SECRET
npm install
# set SEED_ADMIN_PASSWORD in .env (8+ chars, letter + number), then:
npm run seed:admin          # creates the first admin; then delete SEED_ADMIN_PASSWORD from .env
npm run dev                 # http://localhost:5000/api/health
```
The server refuses to start without MONGO_URI and a JWT_SECRET of 32+ characters.

## 3. Frontend
```
cd frontend
cp .env.example .env
npm install
npm run dev                 # http://localhost:5173
```

## What works now
- Login with email or username, show/hide password, role-based redirect (ADMIN -> /admin/dashboard, EMPLOYEE -> /employee/dashboard)
- Forgot password: flags the account for the administrator, who sets a new password (no email service is configured)
- JWT sessions (8h), bcrypt (12 rounds), login rate limiting, helmet, strict CORS
- The server re-reads the user from the database on every request, so deactivation, role and permission changes apply immediately
- Admin-only user API (create employee, set permissions, activate/deactivate, reset password), always enforced on the server
- Responsive layouts with a collapsible sidebar on mobile

## API (this phase)
| Method | Path | Access |
|---|---|---|
| POST | /api/auth/login | public (rate limited) |
| POST | /api/auth/forgot-password | public (rate limited) |
| GET | /api/auth/me | signed in |
| POST | /api/auth/change-password | signed in |
| GET/POST | /api/users | ADMIN |
| PATCH | /api/users/:id | ADMIN |
| POST | /api/users/:id/reset-password | ADMIN |

Sidebar items marked "Soon" are placeholders for later phases.
# Rejet.com
