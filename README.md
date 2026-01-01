# Happy New Year 2026 - Personalized Wish Generator

A beautiful ReactJS application that allows users to create and share personalized New Year 2026 wishes with their loved ones. Each wish generates a unique shareable link.

## Features

- Create personalized New Year wishes
- Unique shareable links for each wish
- Beautiful fireworks and confetti animations
- Twinkling star background
- Fully responsive design (works on all devices)
- MongoDB storage for wishes
- Copy to clipboard and share functionality

## Tech Stack

**Frontend:**
- React 18 with Vite
- Framer Motion (animations)
- React Router DOM (routing)
- tsParticles (fireworks effect)
- Canvas Confetti (confetti effect)
- Axios (API calls)
- React Icons

**Backend:**
- Node.js with Express
- MongoDB with Mongoose
- CORS enabled

## Prerequisites

- Node.js 16+ installed
- MongoDB running locally or MongoDB Atlas connection string

## Installation & Setup

### 1. Clone the repository

```bash
cd happy_new_year
```

### 2. Start MongoDB

Make sure MongoDB is running on your local machine (default: mongodb://localhost:27017)

Or update the `backend/.env` file with your MongoDB Atlas connection string.

### 3. Setup Backend

```bash
cd backend
npm install
npm start
```

The backend server will start on http://localhost:5000

### 4. Setup Frontend

Open a new terminal:

```bash
cd frontend
npm install
npm run dev
```

The frontend will start on http://localhost:3000

## Environment Variables

### Backend (.env)
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/newyear2026
```

### Frontend (.env)
```
VITE_API_URL=http://localhost:5000
```

## Usage

1. Open http://localhost:3000 in your browser
2. Enter the recipient's name (friend, family member, etc.)
3. Enter your name
4. Add an optional personal message
5. Click "Generate Wish Link"
6. Copy or share the unique link with your loved one
7. When they open the link, they'll see a beautiful animated New Year wish!

## Project Structure

```
happy_new_year/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Stars.jsx       # Twinkling stars background
│   │   │   ├── Fireworks.jsx   # Particle fireworks effect
│   │   │   └── Confetti.jsx    # Confetti celebration
│   │   ├── pages/
│   │   │   ├── Home.jsx        # Main form page
│   │   │   └── WishPage.jsx    # Wish display page
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
├── backend/
│   ├── server.js               # Express server with MongoDB
│   ├── .env
│   └── package.json
└── README.md
```

## API Endpoints

- `POST /api/wishes` - Create a new wish
- `GET /api/wishes/:uniqueId` - Get a wish by unique ID
- `GET /api/health` - Health check

## License

MIT

---

Made with love for New Year 2026
