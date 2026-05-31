// ---- server.js ----
// Run: node server.js

const express = require("express");
const mysql   = require("mysql2");
const path    = require("path");

const app  = express();
const PORT = 3000;

// ---- Middleware ----
app.use(express.json());
app.use(express.static(__dirname));

// ---- MySQL Connection ----
const db = mysql.createConnection({
    host:     "localhost",
    user:     "root",         // apna MySQL username
    password: "pre@123#",         // apna MySQL password yahan likho
    database: "student_db"    // jo database banaya tha
});

db.connect((err) => {
    if (err) {
        console.log("❌ MySQL Connection Failed:", err.message);
        return;
    }
    console.log("✅ Connected to MySQL database");
    createTables();
});

// ---- Create Tables ----
function createTables() {

    // Users table
    db.query(`
        CREATE TABLE IF NOT EXISTS users (
            id       INT AUTO_INCREMENT PRIMARY KEY,
            username VARCHAR(100) UNIQUE NOT NULL,
            password VARCHAR(100) NOT NULL
        )
    `, (err) => {
        if (err) console.log("Users table error:", err.message);
        else     console.log("✅ Users table ready");
    });

    // Students table
    db.query(`
        CREATE TABLE IF NOT EXISTS students (
            id      INT AUTO_INCREMENT PRIMARY KEY,
            name    VARCHAR(100) NOT NULL,
            roll    VARCHAR(50)  NOT NULL,
            course  VARCHAR(100) NOT NULL,
            marks1  INT,
            marks2  INT,
            marks3  INT,
            total   INT,
            sgpa    DECIMAL(4,2),
            grade   VARCHAR(5)
        )
    `, (err) => {
        if (err) console.log("Students table error:", err.message);
        else     console.log("✅ Students table ready");
    });
}

// ---- Redirect root to login ----
app.get("/", (req, res) => {
    res.redirect("/login.html");
});

// ===========================================
//              USER ROUTES
// ===========================================

// SIGNUP
app.post("/signup", (req, res) => {
    const { username, password } = req.body;

    if (!username || !password) {
        return res.json({ success: false, message: "Please fill all fields" });
    }

    const sql = "INSERT INTO users (username, password) VALUES (?, ?)";

    db.query(sql, [username, password], (err) => {
        if (err) {
            return res.json({ success: false, message: "Username already taken!" });
        }
        res.json({ success: true, message: "Signup successful!" });
    });
});

// LOGIN
app.post("/login", (req, res) => {
    const { username, password } = req.body;

    const sql = "SELECT * FROM users WHERE username = ? AND password = ?";

    db.query(sql, [username, password], (err, rows) => {
        if (err) return res.json({ success: false, message: "Server error" });

        if (rows.length > 0) {
            res.json({ success: true, message: "Login successful!" });
        } else {
            res.json({ success: false, message: "Wrong username or password!" });
        }
    });
});

// ===========================================
//            STUDENT ROUTES
// ===========================================

// Helper: calculate grade
function calculateGrade(total) {
    if (total >= 270) return "A";
    if (total >= 225) return "B";
    if (total >= 180) return "C";
    return "D";
}

// ADD STUDENT
app.post("/add-student", (req, res) => {
    const { name, roll, course, marks1, marks2, marks3 } = req.body;

    if (!name || !roll || !course) {
        return res.json({ success: false, message: "Please fill all fields" });
    }

    const m1    = parseInt(marks1) || 0;
    const m2    = parseInt(marks2) || 0;
    const m3    = parseInt(marks3) || 0;
    const total = m1 + m2 + m3;
    const sgpa  = (total / 30).toFixed(2);
    const grade = calculateGrade(total);

    const sql = `
        INSERT INTO students (name, roll, course, marks1, marks2, marks3, total, sgpa, grade)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    db.query(sql, [name, roll, course, m1, m2, m3, total, sgpa, grade], (err) => {
        if (err) return res.json({ success: false, message: "Error adding student" });
        res.json({ success: true, message: "Student added successfully!" });
    });
});

// GET ALL STUDENTS
app.get("/students", (req, res) => {
    const search = req.query.search || "";

    const sql = `
        SELECT * FROM students
        WHERE name LIKE ?
        ORDER BY id DESC
    `;

    db.query(sql, [`%${search}%`], (err, rows) => {
        if (err) return res.json({ success: false, message: "Error fetching students" });
        res.json({ success: true, students: rows });
    });
});

// DELETE STUDENT
app.delete("/delete-student/:id", (req, res) => {
    const id  = req.params.id;
    const sql = "DELETE FROM students WHERE id = ?";

    db.query(sql, [id], (err) => {
        if (err) return res.json({ success: false, message: "Error deleting student" });
        res.json({ success: true, message: "Student deleted!" });
    });
});

// ---- Start Server ----
app.listen(PORT, () => {
    console.log(`🚀 Server running at http://localhost:${PORT}`);
});