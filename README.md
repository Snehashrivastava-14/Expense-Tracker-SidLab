# Expense-Tracker-SidLab

This repository contains a simple MERN-style Expense Tracker split into two parts:

- `backend/` - Node.js + Express API using Mongoose for MongoDB
- `frontend/my-app` - React (Vite) frontend using TailwindCSS



## Prerequisites

- Node.js (v16 or newer) and npm
- Git 
- MongoDB instance (local `mongod` or Atlas connection string)

## Backend (API)

1. Open a terminal and change into the backend folder:

```powershell
cd backend
```

2. Install dependencies:

```powershell
npm install
```

3. Create environment variables.
   - Copy or create a `.env` file in `backend/` 

```env
# MongoDB connection string (replace with your URI)
MONGO_URI=mongodb://localhost:27017/expense-tracker

# A long random secret for signing JWTs
JWT_SECRET=change_this_to_a_secure_random_string

# Port the backend listens on
PORT=5000
```

4. Run the backend in development (nodemon):

```powershell
npm run dev
```


The backend listens on the port set in `.env` (default `5000`). The API base path in the frontend expects `/api` (e.g. `http://localhost:5000/api`).

## Frontend (React + Vite)

1. Open a terminal and change into the frontend app folder:

```powershell
cd frontend\my-app
```

2. Install dependencies:

```powershell
npm install
```

3. Configure the frontend API base (optional):

The frontend reads an environment variable `VITE_API_BASE`. If not set it defaults to `http://localhost:5000/api`.

To override, create a `.env` in `frontend/my-app` with:

```env
VITE_API_BASE=http://localhost:5000/api
```

4. Run the development server:

```powershell
npm run dev
```

