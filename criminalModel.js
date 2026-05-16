const db = require('../db');

exports.getAllCriminals = (callback) => {
    db.query("SELECT * FROM Criminal", callback);
};

exports.addCriminal = (name, age, address, history, callback) => {
    db.query(
        "INSERT INTO Criminal (name, age, address, crime_history) VALUES (?, ?, ?, ?)",
        [name, age, address, history],
        callback
    );
};