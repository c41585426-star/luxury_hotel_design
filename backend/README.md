# The Haveli Grand Heritage — Backend API

Express.js + MongoDB (Mongoose) REST API for The Haveli Grand Heritage Hotel frontend.

## Prerequisites

- **Node.js** v18+ (tested with v20.18.0)
- **MongoDB** (either a local MongoDB Community Server running on `127.0.0.1:27017` or a MongoDB Atlas cluster URI)

## Setup & Environment Variables

1. Install dependencies:
   ```bash
   cd backend
   npm install
   ```

2. Configure environment variables:
   Copy `.env.example` to `.env` and update values as needed:
   - `PORT`: Backend HTTP port (default `5000`)
   - `NODE_ENV`: `development` or `production`
   - `MONGODB_URI`: Your MongoDB connection string (e.g., `mongodb://127.0.0.1:27017/the_haveli_heritage` or your `mongodb+srv://...` Atlas URI)
   - `JWT_SECRET`: Strong random secret string (at least 16 characters; never commit real secrets)
   - `JWT_EXPIRES_IN`: JWT expiration (e.g., `7d`)
   - `CLIENT_ORIGIN`: Allowed CORS origin(s) for the React frontend (default `http://localhost:5173`)

3. Seed hotel data (optional — the server also seeds empty collections automatically on startup):
   ```bash
   npm run seed
   ```

4. Start the backend server:
   ```bash
   npm run dev
   ```
   If you do not have a separate MongoDB server running locally yet, you can launch the backend with a persistent local MongoDB instance via `mongodb-memory-server` (stored in `backend/.mongodb-data/`):
   ```bash
   npm run dev:local
   ```
   Or for production:
   ```bash
   npm start
   ```

5. Run automated API integration tests (uses `mongodb-memory-server`):
   ```bash
   npm test
   ```

## API Endpoints

- `GET /api/health` — Server and MongoDB connection health
- `POST /api/auth/register` — Register guest user (bcrypt password hashing + JWT)
- `POST /api/auth/login` — Authenticate guest user + return JWT
- `GET /api/auth/me` — Get current authenticated user profile (Bearer token)
- `GET /api/tasks` — List authenticated user's stay requests/tasks (`?status=`, `?category=`)
- `POST /api/tasks` — Create a stay request/task
- `GET /api/tasks/:id` — Get single task (owner-authorized)
- `PUT|PATCH /api/tasks/:id` — Update task (owner-authorized)
- `DELETE /api/tasks/:id` — Delete task (owner-authorized)
- `GET /api/rooms` & `GET /api/rooms/:id` — Hotel rooms & suites (`?category=`)
- `GET /api/dining/venues` & `GET /api/dining/experiences` — Dining venues & culinary experiences
- `GET /api/hotel/overview` — Offers, amenities, facilities, gallery, and reviews
- `POST /api/bookings`, `GET /api/bookings`, `DELETE /api/bookings/:id` — Room/package bookings
- `POST /api/dining/reservations`, `GET /api/dining/reservations` — Table reservations
- `POST /api/enquiries`, `GET /api/enquiries` — Concierge & event enquiries
