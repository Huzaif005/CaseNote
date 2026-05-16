const db = require('../db');

exports.login = (req, res) => {
    const { username, password } = req.body;

    db.query("SELECT * FROM PoliceStation WHERE username = ? AND password = ?", [username, password], (err, results) => {
        if (err) return res.status(500).send("Database error");
        
        if (results.length > 0) {
            // Send back station info
            res.json({ message: "Login successful", station_id: results[0].station_id, station_name: results[0].station_name });
        } else {
            res.status(401).send("Invalid credentials");
        }
    });
};

exports.register = (req, res) => {
    const { station_name, username, password } = req.body;

    // Check if username already exists
    db.query("SELECT * FROM PoliceStation WHERE username = ?", [username], (err, results) => {
        if (err) return res.status(500).send("Database error");
        
        if (results.length > 0) {
            return res.status(400).send("Username already exists");
        }

        db.query("INSERT INTO PoliceStation (station_name, username, password) VALUES (?, ?, ?)", 
        [station_name, username, password], (err, result) => {
            if (err) return res.status(500).send("Database error during registration");
            res.json({ message: "Registration successful" });
        });
    });
};