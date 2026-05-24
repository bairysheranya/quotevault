# 📜 QuoteVault

A full-stack **Quote Generator with History** — built with React, Express, MongoDB, and Tailwind CSS.

Fetch random quotes from public APIs, save them to your personal vault, search your history, and share your favourites.

![QuoteVault](https://img.shields.io/badge/React-18-blue?logo=react) ![Express](https://img.shields.io/badge/Express-4-green?logo=express) ![MongoDB](https://img.shields.io/badge/MongoDB-8-green?logo=mongodb) ![Tailwind](https://img.shields.io/badge/Tailwind-3-blue?logo=tailwindcss)

---

## ✨ Features

| Feature | Details |
|---|---|
| 🎲 Random quotes | Fetches from `quotable.io` with `dummyjson.com` fallback |
| 💾 Auto-save | Every quote is saved to MongoDB automatically |
| 🔁 Duplicate guard | MongoDB unique index prevents storing the same quote twice |
| 🔍 Search history | Full-text search across quote text and author names |
| 🗑️ Delete quotes | Remove individual quotes or clear the entire vault |
| 📋 Copy to clipboard | One-click copy of the formatted quote |
| 🐦 Share on X | Tweet any quote directly |
| 🔔 Toast notifications | Real-time feedback for every action |
| 💀 Skeleton loaders | Smooth loading states everywhere |
| 📱 Fully responsive | Works beautifully on mobile and desktop |
| 🌑 Dark mode UI | Polished dark theme with gold accents |

---

## 🗂️ Project Structure

```
quotevault/
├── server/                     # Node.js + Express backend
│   ├── config/
│   │   └── db.js               # MongoDB connection
│   ├── middleware/
│   │   └── errorHandler.js     # Centralised error handling
│   ├── models/
│   │   └── Quote.js            # Mongoose schema
│   ├── routes/
│   │   └── quotes.js           # All API routes
│   ├── index.js                # Server entry point
│   ├── .env.example            # Environment variables template
│   └── package.json
│
└── client/                     # React + Vite + Tailwind frontend
    ├── public/
    │   └── favicon.svg
    ├── src/
    │   ├── components/
    │   │   ├── Header.jsx        # Hero header
    │   │   ├── QuoteCard.jsx     # Main quote display card
    │   │   ├── HistorySection.jsx # History list with search
    │   │   └── HistoryItem.jsx   # Single history row
    │   ├── hooks/
    │   │   └── useQuotes.js      # Custom React hooks
    │   ├── services/
    │   │   └── api.js            # Axios config + API calls
    │   ├── utils/
    │   │   └── helpers.js        # Date, copy, tweet utilities
    │   ├── App.jsx               # Root component
    │   ├── main.jsx              # React entry point
    │   └── index.css             # Global styles
    ├── index.html
    ├── vite.config.js
    ├── tailwind.config.js
    ├── postcss.config.js
    └── package.json
```

---

## 🚀 Quick Start (Local Development)

### Prerequisites

- Node.js ≥ 18
- MongoDB (local install **or** MongoDB Atlas account)
- npm ≥ 9

---

### 1. Clone the repo

```bash
git clone https://github.com/yourname/quotevault.git
cd quotevault
```

---

### 2. Set up the backend

```bash
cd server
npm install
cp .env.example .env
```

Edit `.env`:
```env
MONGODB_URI=mongodb://localhost:27017/quotevault   # or Atlas URI
PORT=5000
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

Start the server:
```bash
npm run dev     # development (nodemon — hot reload)
# or
npm start       # production
```

Server runs at **http://localhost:5000**

Verify: visit **http://localhost:5000/health** — should return `{ status: "healthy" }`

---

### 3. Set up the frontend

```bash
cd ../client
npm install
cp .env.example .env
```

`.env` can stay empty in development (Vite proxies `/api` → `localhost:5000` automatically).

```bash
npm run dev
```

Frontend runs at **http://localhost:5173** 🎉

---

## 🌐 API Reference

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/quote/random` | Fetch random quote, save to DB |
| `GET` | `/api/quotes` | Get all saved quotes (newest first) |
| `GET` | `/api/quotes?search=courage` | Full-text search |
| `DELETE` | `/api/quotes/:id` | Delete a single quote |
| `DELETE` | `/api/quotes` | Clear all quotes |
| `GET` | `/api/quotes/stats` | Collection statistics |
| `GET` | `/health` | Server health check |

### Example response — GET /api/quote/random

```json
{
  "success": true,
  "data": {
    "_id": "65f1a2b3c4d5e6f7a8b9c0d1",
    "text": "The only way to do great work is to love what you do.",
    "author": "Steve Jobs",
    "source": "quotable.io",
    "createdAt": "2025-01-15T10:30:00.000Z",
    "updatedAt": "2025-01-15T10:30:00.000Z"
  },
  "isDuplicate": false,
  "message": "New quote saved!"
}
```

---

## ☁️ Deployment

### MongoDB Atlas (Database)

1. Create a free cluster at [mongodb.com/atlas](https://www.mongodb.com/atlas)
2. Create a database user (remember the password)
3. Whitelist all IPs: `0.0.0.0/0` (or your server IP)
4. Get your connection string:
   ```
   mongodb+srv://<user>:<password>@cluster.mongodb.net/quotevault
   ```

---

### Backend → Render

1. Push your code to GitHub
2. Go to [render.com](https://render.com) → New Web Service
3. Connect your repo, set **Root Directory** to `server`
4. Build command: `npm install`
5. Start command: `npm start`
6. Add environment variables:
   - `MONGODB_URI` = your Atlas connection string
   - `CLIENT_URL` = your Vercel frontend URL
   - `NODE_ENV` = `production`
   - `PORT` = `5000`

---

### Backend → Railway

1. Go to [railway.app](https://railway.app) → New Project → GitHub Repo
2. Set root directory to `server`
3. Add environment variables (same as above)
4. Railway auto-detects Node.js and deploys

---

### Frontend → Vercel

1. Go to [vercel.com](https://vercel.com) → New Project → GitHub Repo
2. Set **Root Directory** to `client`
3. Framework preset: **Vite**
4. Add environment variable:
   - `VITE_API_BASE_URL` = your Render/Railway backend URL (e.g. `https://quotevault.onrender.com`)
5. Deploy!

---

## 🔒 Security Features

- **Helmet.js** — Secure HTTP headers
- **Rate limiting** — 100 requests / 15 min per IP
- **CORS** — Restricted to configured origin only
- **Input sanitisation** — Mongoose schema validation + `trim()`
- **Request size limit** — 10kb body limit
- **MongoDB injection** — Mongoose sanitises all queries automatically

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, Vite, Tailwind CSS 3 |
| Icons | react-icons (Feather set) |
| Toasts | react-hot-toast |
| HTTP client | Axios |
| Backend | Node.js, Express 4 |
| Database | MongoDB, Mongoose 8 |
| Security | Helmet, express-rate-limit, CORS |
| Logging | Morgan |
| Dev server | Nodemon |

---

## 💡 Extending the Project

Ideas to take this further:

- **User accounts** — Add JWT auth so each user has their own vault
- **Tags / categories** — Let users tag quotes by topic
- **Favourites** — Star quotes for a favourites feed
- **Export** — Download vault as CSV or PDF
- **Browser extension** — Save quotes from any webpage
- **Daily digest email** — Send a random saved quote every morning

---

## 📄 License

MIT — free to use, modify, and share.
