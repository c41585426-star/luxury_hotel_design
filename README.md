# The Haveli Grand Heritage — Full-Stack Web Application

A full-stack luxury heritage hotel web application for **The Haveli Grand Heritage (Udaipur, Rajasthan)**, converted from a Google Stitch UI design into a responsive **React + TypeScript + Tailwind CSS** frontend and a **Node.js + Express.js + MongoDB** REST API backend.

---

## Project Structure

```text
.
├── frontend/                   # React + Vite + TypeScript + Tailwind CSS application
│   ├── public/assets/          # Local logo fallback asset
│   ├── src/
│   │   ├── components/         # Reusable layout & common UI components
│   │   ├── context/            # AuthContext (JWT session state)
│   │   ├── data/               # Static fallback hotel data
│   │   ├── pages/              # Route pages (Home, Rooms, Dining, Experiences, Overview, Portal)
│   │   └── services/           # Typed REST API client
│   ├── .env.example
│   └── package.json
├── backend/                    # Node.js + Express.js + Mongoose REST API
│   ├── src/
│   │   ├── config/             # Environment validation & MongoDB connection
│   │   ├── middleware/         # JWT auth, Zod validation, centralized error handler
│   │   ├── models/             # Mongoose schemas (User, Task, Room, Booking, etc.)
│   │   ├── routes/             # REST endpoints (auth, tasks, hotel catalog, bookings)
│   │   ├── seed/               # Idempotent hotel catalog seeder
│   │   ├── app.js              # Express app setup (Helmet, CORS, JSON, routes)
│   │   ├── server.js           # Production/standard entry point (uses MONGODB_URI)
│   │   └── serverLocalDb.js    # Local persistent MongoDB runner (dev:local)
│   ├── tests/                  # Integration tests (node:test + supertest + mongodb-memory-server)
│   ├── .env.example
│   ├── README.md
│   └── package.json
├── royal_haveli_heritage/      # Original Stitch design tokens (DESIGN.md)
├── home_the_haveli_grand_heritage/
├── rooms_suites_the_haveli_grand_heritage/
├── dining_the_haveli_grand_heritage/
├── experiences_amenities_the_haveli_grand_heritage/
├── the_haveli_grand_heritage_hotel/
└── the_haveli_grand_heritage_logo/
```

---

## Key Features

### Frontend (`frontend/`)
- **Home (`/`)**: Cinematic Lake Pichola hero, interactive availability widget, featured suites, heritage story, privilege packages, guest review, and concierge desk links.
- **Rooms & Suites (`/rooms`)**: Filterable accommodations (`All`, `Lake View`, `Garden Courtyard`, `Royal Suites`, `Plunge Pool`), suite details & reservation modal, and stay inclusions.
- **Dining (`/dining`)**: Venue category tabs, expandable specialty & beverage drawers, culinary experiences, and table reservation form.
- **Experiences & Amenities (`/experiences`)**: Category filters (`Wellness & Spa`, `Lake Activities`, `Weddings & Events`, `Amenities`), Darbar Banquet showcase, and concierge enquiry form.
- **Palace Overview (`/overview`)**: Comprehensive 13-section heritage showcase with interactive gallery tabs, reviews, proximity matrix, stay enquiry form, and footer.
- **Royal Guest Portal (`/portal`)**: JWT-authenticated guest account portal for registering/signing in, managing personal stay requests/itinerary tasks (full CRUD with categories, priorities, statuses, and target dates), and viewing suite bookings & dining reservations.

### Backend (`backend/`)
- **Authentication & Security**: Password hashing with `bcryptjs`, JWT authentication (`jsonwebtoken`), route protection & resource ownership checks, `helmet`, `cors`, and `zod` request validation.
- **MongoDB Persistence**: Mongoose models with automatic idempotent seeding of rooms, dining venues, culinary experiences, amenities, offers, gallery items, and reviews.

---

## Prerequisites

- **Node.js** v18+ (tested on v20.18.0) and **npm**
- **MongoDB** (local MongoDB Community Server on `127.0.0.1:27017` or a MongoDB Atlas URI), or use `npm run dev:local` in `backend/` for a local persistent `mongodb-memory-server` instance.

---

## Environment Configuration

### Backend (`backend/.env`)
Copy `backend/.env.example` to `backend/.env` and provide your own values (never commit real secrets):

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://127.0.0.1:27017/the_haveli_heritage
JWT_SECRET=replace_with_your_secure_random_jwt_secret
JWT_EXPIRES_IN=7d
CLIENT_ORIGIN=http://localhost:5173
```

### Frontend (`frontend/.env`)
Copy `frontend/.env.example` to `frontend/.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

---

## Installation & Running Locally

### 1. Start the Backend
```bash
cd backend
npm install

# Option A: Connect to MongoDB configured in backend/.env (MONGODB_URI)
npm run dev

# Option B: Run with a local persistent MongoDB instance (stored in backend/.mongodb-data/)
npm run dev:local
```

Optional manual database seed:
```bash
npm run seed
```

Backend runs at: `http://localhost:5000` (health check: `http://localhost:5000/api/health`).

### 2. Start the Frontend
```bash
cd frontend
npm install
npm run dev
```

Frontend runs at: `http://localhost:5173/`.

---

## Testing & Building

### Backend API Integration Tests
```bash
cd backend
npm test
```

### Frontend Type Check & Production Build
```bash
cd frontend
npm run build
npm run preview
```

---

## REST API Overview

| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| `GET` | `/api/health` | Public | Server & MongoDB connection status |
| `POST` | `/api/auth/register` | Public | Register a new user & return JWT |
| `POST` | `/api/auth/login` | Public | Authenticate user & return JWT |
| `GET` | `/api/auth/me` | Bearer JWT | Get current authenticated user profile |
| `GET` | `/api/tasks` | Bearer JWT | List current user's tasks (`?status=`, `?category=`) |
| `POST` | `/api/tasks` | Bearer JWT | Create a new task |
| `GET` | `/api/tasks/:id` | Bearer JWT | Get a single task (owner-authorized) |
| `PUT` / `PATCH` | `/api/tasks/:id` | Bearer JWT | Update task details or status (owner-authorized) |
| `DELETE` | `/api/tasks/:id` | Bearer JWT | Delete a task (owner-authorized) |
| `GET` | `/api/rooms` | Public | List rooms & suites (`?category=`) |
| `GET` | `/api/rooms/:id` | Public | Get room details by `id` |
| `GET` | `/api/dining/venues` | Public | List dining venues (`?category=`) |
| `GET` | `/api/dining/experiences` | Public | List culinary experiences |
| `GET` | `/api/hotel/overview` | Public | Get offers, amenities, facilities, gallery, and reviews |
| `POST` | `/api/bookings` | Optional JWT | Create a room or offer booking |
| `GET` / `DELETE` | `/api/bookings` / `/:id` | Bearer JWT | List or cancel authenticated user's bookings |
| `POST` / `GET` | `/api/dining/reservations` | Optional / Bearer JWT | Create or list dining table reservations |
| `POST` / `GET` | `/api/enquiries` | Optional / Bearer JWT | Submit or list concierge & event enquiries |
