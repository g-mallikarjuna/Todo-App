# Full-Stack Todo App

A full-stack task management web application built with **React (Vite)**, **Node.js**, **Express.js**, and **MySQL**. Features secure user authentication, profile management, and full CRUD task operations.

# Features
- **Authentication & Sessions:** Signup, login, logout, and permanent account deletion using `bcrypt` password hashing and HTTP-only JWT cookies.
- **Server-Side Token Invalidation:** Uses a database-backed `token_id` counter verified in auth middleware so logged-out JWTs cannot be replayed.
- **Task Management (CRUD):** Create, view, inline-edit, mark as completed, and delete tasks.
- **Ownership Security:** All task queries are scoped to the authenticated user (`WHERE user_id = ?`).
- **Profile Management:** Edit username, email, or password from a protected route (`/editpage`).

# Tech Stack
- **Frontend:** React, Vite, React Router DOM
- **Backend:** Node.js, Express.js, JWT, bcrypt, cookie-parser, cors
- **Database:** MySQL (`mysql2/promise`)

# Project Structure
Todo-app/
-client/   # React + Vite frontend
-server/   # Node.js + Express + MySQL backend

# CLONE THE REPOSITORY

```git clone https://github.com/g-mallikarjuna/Todo-App.git```

```cd Todo-App```

# SETUP BACKEND(server/)
```cd server
npm install``` ## install all necessary dependencies

# Create a .env file in server/(see .env.example)

```PORT=5000
HOST=localhost
USER=root
PASSWORD=your_mysql_password
DATABASE=your_database_name
JWT_SECRET_KEY=your_jwt_secret_key```

# START THE BACKEND SERVER
```node index.js
```
# SETUP FRONTEND(client/)
```cd client
npm install # install all necessary dependencies```

# START THE FRONTEND SERVER
```npm run dev
```

# AUTHOR
Mallikarjuna