// File: backend/db.js

const mysql = require('mysql2');

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "root",
    database: "crime_db"
});

db.connect(err => {
    if (err) throw err;
    console.log("Database Connected");
});

module.exports = db;