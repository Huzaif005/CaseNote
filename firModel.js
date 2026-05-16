const db = require('../db');

exports.createCase = (title, description, callback) => {
    db.query(
        "INSERT INTO Case_Details (title, description, status) VALUES (?, ?, 'Open')",
        [title, description],
        callback
    );
};

exports.createFIR = (caseId, description, callback) => {
    db.query(
        "INSERT INTO FIR (case_id, description) VALUES (?, ?)",
        [caseId, description],
        callback
    );
};