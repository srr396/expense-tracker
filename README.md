# Expense Tracker (MERN Stack)

A full-stack expense tracking app — user auth, CRUD for income/expense records,
REST API backend, React frontend.

```
expense-tracker/
  backend/    Node.js + Express + MongoDB (Mongoose) + JWT auth
  frontend/   React (Vite) + React Router + Axios
```

## 1. Prerequisites

- Node.js 18+ and npm installed
- MongoDB running somewhere reachable — either:
  - Local MongoDB installed on your machine, OR
  - A free MongoDB Atlas cluster (recommended if you don't want to install MongoDB locally)

## 2. Backend setup

```bash
cd backend
npm install
cp .env.example .env
```

Open `.env` and fill in:

```
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/expense-tracker
JWT_SECRET=any_long_random_string_here
```

- If using **local MongoDB**, the default `MONGO_URI` above works as-is (just make sure `mongod` is running).
- If using **MongoDB Atlas**, replace `MONGO_URI` with your connection string from Atlas
  (Database → Connect → Drivers), e.g.:
  `mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/expense-tracker`
- `JWT_SECRET` can be any random string — used to sign login tokens. Example: run
  `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"` to generate one.

Start the backend:

```bash
npm run dev
```

You should see:
```
MongoDB connected: ...
Server running on port 5000
```

Test it's alive by visiting `http://localhost:5000` in your browser — you should see a JSON message.

## 3. Frontend setup

Open a **new terminal** (keep the backend running):

```bash
cd frontend
npm install
cp .env.example .env
```

The default `.env` already points to `http://localhost:5000/api`, which matches the backend
above. Change it only if you changed the backend's `PORT`.

Start the frontend:

```bash
npm run dev
```

Visit `http://localhost:5173` in your browser. Register a new account, then log in and start
adding income/expense transactions.

## 4. How it works

- **Auth**: Register/Login hit `/api/auth/register` and `/api/auth/login`, which return a JWT.
  The token is stored in `localStorage` and attached to every API request via an Axios
  interceptor (`frontend/src/api/axios.js`).
- **Protected routes**: The backend's `middleware/auth.js` checks the JWT on every
  `/api/transactions/*` request. The frontend's `PrivateRoute.jsx` redirects to `/login` if
  there's no logged-in user.
- **CRUD**: `routes/transactionRoutes.js` implements Create / Read / Update / Delete for
  transactions, scoped to the logged-in user only.
- **Summary**: The `GET /api/transactions` endpoint also returns income/expense/balance totals,
  shown as cards on the dashboard.

## 5. API Reference

| Method | Endpoint                 | Auth required | Description                    |
|--------|---------------------------|:--:|---------------------------------|
| POST   | `/api/auth/register`      | No | Create a new user               |
| POST   | `/api/auth/login`         | No | Log in, get JWT                 |
| GET    | `/api/auth/me`            | Yes| Get current user info           |
| GET    | `/api/transactions`       | Yes| List transactions + summary     |
| POST   | `/api/transactions`       | Yes| Create a transaction            |
| GET    | `/api/transactions/:id`   | Yes| Get one transaction             |
| PUT    | `/api/transactions/:id`   | Yes| Update a transaction            |
| DELETE | `/api/transactions/:id`   | Yes| Delete a transaction            |

Protected routes require header: `Authorization: Bearer <token>`

## 6. Common issues

- **"MongoDB connection error"** → MongoDB isn't running locally, or your Atlas connection
  string / IP whitelist is wrong. In Atlas, go to Network Access and allow your current IP
  (or `0.0.0.0/0` for testing).
- **CORS errors in browser console** → make sure the backend is actually running on the port
  your frontend `.env` points to.
- **401 Unauthorized on every request** → your token expired or `JWT_SECRET` changed after
  logging in; just log out and log back in.

## 7. Suggested next steps (optional, for portfolio polish)

- Add charts (e.g. category-wise pie chart) using a library like `recharts`
- Add pagination/filtering by date range or category on the transaction list
- Deploy backend to Render/Railway and frontend to Vercel/Netlify, and add live demo links to
  your resume/portfolio
