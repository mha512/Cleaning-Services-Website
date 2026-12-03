<<<<<<< HEAD
# Aurum Cleaning Services — MERN Stack Website

A complete, production-quality MERN stack web application for **Aurum Cleaning Services**, featuring a reference-inspired UI/UX, 4 full pages (`Home`, `Services`, `About Us`, `Contact / Get a Quote`), Framer Motion animations, responsive mobile/tablet/desktop layouts, and an Express + MongoDB REST API.

## Tech Stack
- **Frontend:** React 19, Vite, Tailwind CSS v4, React Router DOM, Framer Motion, Lucide React, Axios
- **Backend:** Node.js, Express 5, MongoDB, Mongoose, Express Validator, Helmet, CORS, Dotenv

## Project Structure
```text
Cleaning Services Website/
├── client/                 # React + Vite frontend
│   ├── public/images/      # Local high-resolution cleaning service photography
│   └── src/
│       ├── components/     # Layout, Navbar, Footer, Forms, Common UI
│       ├── context/        # Location, Portal & Estimate Cart state
│       ├── data/           # Service, Team, FAQ, Stats & Area datasets
│       ├── pages/          # Home, Services, About, Contact
│       └── services/       # Axios API client
├── server/                 # Express + MongoDB backend
│   ├── config/             # MongoDB connection
│   ├── controllers/        # Quote & Contact controllers
│   ├── middleware/         # Validation & error handling
│   ├── models/             # Mongoose Quote & Contact schemas
│   ├── routes/             # REST API routes
│   └── server.js           # Express app entry point
├── .env.example
└── progress.md
```

## Setup & Running Instructions

### 1. Environment Variables
Copy `server/.env.example` to `server/.env` and configure your MongoDB URI:
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/aurum_cleaning
CLIENT_URL=http://localhost:5173
```

### 2. Install Dependencies
```bash
# Backend
cd server
npm install

# Frontend
cd ../client
npm install
```

### 3. Run Development Servers
Open two terminals:

**Terminal 1 (Backend API):**
```bash
cd server
npm run dev
```

**Terminal 2 (Frontend Vite App):**
```bash
cd client
npm run dev
```

Visit `http://localhost:5173` in your browser.

## API Endpoints
- `GET /api/health` — Server and MongoDB connection status
- `POST /api/quotes` — Submit a new free quote request (stored in MongoDB)
- `GET /api/quotes` — Retrieve latest quote requests
- `POST /api/contacts` — Submit a general contact inquiry
- `GET /api/contacts` — Retrieve latest contact inquiries
=======
# Cleaning-Services-Website
>>>>>>> 544ac28002d729f6b8dc831fc1896f6e2af9e4bd
