const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
});

db.connect((err) => {
    if (err) {
        console.log("Database connection failed:", err.message);
        return;
    }
    console.log("MySQL Connected Successfully!");
});

app.get("/", (req, res) => {
    res.send("Student Management API is Running!");
});
app.get("/students", (req, res) => {
    db.query("SELECT * FROM students", (err, results) => {
        if (err) {
            return res.status(500).json(err);
        }
        res.json(results);
    });
});
app.post("/students", (req, res) => {
    const { name, email, age, course, phone } = req.body;

    const sql = "INSERT INTO students (name, email, age, course, phone) VALUES (?, ?, ?, ?, ?)";

    db.query(sql, [name, email, age, course, phone], (err, result) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }

        res.status(201).json({
            message: "Student Registered Successfully!",
            studentId: result.insertId
        });
    });
});
app.post("/students", (req, res) => {
    const { name, email, age, course, phone } = req.body;

    const sql = "INSERT INTO students (name, email, age, course, phone) VALUES (?, ?, ?, ?, ?)";

    db.query(sql, [name, email, age, course, phone], (err, result) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }

        res.status(201).json({
            message: "Student Registered Successfully!",
            studentId: result.insertId
        });
    });
});
app.put("/students/:id", (req, res) => {
    const { name, email, age, course, phone } = req.body;
    const id = req.params.id;

    const sql = "UPDATE students SET name=?, email=?, age=?, course=?, phone=? WHERE id=?";

    db.query(sql, [name, email, age, course, phone, id], (err, result) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: "Student not found" });
        }

        res.json({ message: "Student Updated Successfully!" });
    });
});
app.delete("/students/:id", (req, res) => {
    const id = req.params.id;

    const sql = "DELETE FROM students WHERE id=?";

    db.query(sql, [id], (err, result) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.json({
            message: "Student Deleted Successfully!"
        });
    });
});

app.listen(process.env.PORT || 5000, () => {
    console.log("Server running on port 5000");
});