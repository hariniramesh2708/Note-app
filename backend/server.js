const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// MySQL connection
const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "hariniramesh2006",
    database: "notes_app"
});

// Connect to MySQL
db.connect((err) => {
    if (err) {
        console.error("MySQL connection failed:", err);
        return;
    }

    console.log("MySQL connected successfully!");
});

// Test route
app.get("/", (req, res) => {
    res.send("Notes App Backend is Running!");
});

// Get all notes
app.get("/notes", (req, res) => {
    const sql = "SELECT * FROM notes ORDER BY id DESC";

    db.query(sql, (err, results) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ error: "Failed to fetch notes" });
        }

        res.json(results);
    });
});

// Add a note
app.post("/notes", (req, res) => {
    const { content } = req.body;

    if (!content || content.trim() === "") {
        return res.status(400).json({ error: "Note cannot be empty" });
    }

    const sql = "INSERT INTO notes (content) VALUES (?)";

    db.query(sql, [content], (err, result) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ error: "Failed to add note" });
        }

        res.json({
            message: "Note added successfully",
            id: result.insertId
        });
    });
});

// Delete a note
app.delete("/notes/:id", (req, res) => {
    const { id } = req.params;

    const sql = "DELETE FROM notes WHERE id = ?";

    db.query(sql, [id], (err) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ error: "Failed to delete note" });
        }

        res.json({ message: "Note deleted successfully" });
    });
});

// Update a note
app.put("/notes/:id", (req, res) => {
    const { id } = req.params;
    const { content } = req.body;

    const sql = "UPDATE notes SET content = ? WHERE id = ?";

    db.query(sql, [content, id], (err) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ error: "Failed to update note" });
        }

        res.json({ message: "Note updated successfully" });
    });
});

// Start server
app.listen(5001, () => {
    console.log("Notes App server running on http://localhost:5001");
});