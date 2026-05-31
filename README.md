# Student Management System - Backend

## Folder Structure

```
backend/
│
├── server.js          ← Main backend file (Node.js)
├── package.json       ← Project info & dependencies
├── school.db          ← SQLite database (auto created on first run)
│
└── public/            ← All your HTML/CSS files go here
    ├── login.html
    ├── Signup.html
    ├── data-entry.html
    ├── table.html
    └── typing.css
```

## How to Run

### Step 1 — Install Node.js
Download from: https://nodejs.org

### Step 2 — Install dependencies
Open terminal in the `backend` folder and run:
```
npm install
```

### Step 3 — Start the server
```
node server.js
```

### Step 4 — Open in browser
```
http://localhost:3000/login.html
```

That's it! 🎉

---

## API Routes

| Method | Route                  | What it does           |
|--------|------------------------|------------------------|
| POST   | /signup                | Create new account     |
| POST   | /login                 | Login check            |
| POST   | /add-student           | Add a new student      |
| GET    | /students              | Get all students       |
| GET    | /students?search=name  | Search students        |
| DELETE | /delete-student/:id    | Delete a student       |

---

## What changed from localStorage version

| Before (localStorage)     | After (Backend)             |
|---------------------------|-----------------------------|
| Data saved in browser     | Data saved in database file |
| Data deleted on clear     | Data saved permanently      |
| No real login security    | Users stored in DB          |
| No delete feature         | Delete button added         |
| Data only on your device  | Can be shared on network    |
