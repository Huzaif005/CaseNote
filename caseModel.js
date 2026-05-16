const db = require('../db');

exports.getAllCases = (callback) => {
    const query = `
        SELECT c.case_id, c.title, c.description, c.status, 
               cr.name as criminal_name, cr.crime_history, cr.time_spent_in_jail,
               o.name as assigned_officer
        FROM Case_Details c
        LEFT JOIN Criminal cr ON c.criminal_id = cr.criminal_id
        LEFT JOIN Case_Assignment ca ON c.case_id = ca.case_id
        LEFT JOIN Officer o ON ca.officer_id = o.officer_id
        ORDER BY c.case_id DESC
    `;
    db.query(query, callback);
};

exports.addCaseWithCriminal = (caseData, criminalData, callback) => {
    db.beginTransaction(err => {
        if (err) return callback(err);
        
        db.query(
            "INSERT INTO Criminal (name, age, address, crime_history, time_spent_in_jail) VALUES (?, ?, ?, ?, ?)",
            [criminalData.name, criminalData.age, criminalData.address, criminalData.crime_history, criminalData.jail_time],
            (err2, result) => {
                if (err2) return db.rollback(() => callback(err2));
                
                const criminalId = result.insertId;
                
                db.query(
                    "INSERT INTO Case_Details (title, description, status, criminal_id) VALUES (?, ?, 'Open', ?)",
                    [caseData.title, caseData.description, criminalId],
                    (err3, caseResult) => {
                        if (err3) return db.rollback(() => callback(err3));
                        
                        db.commit(err4 => {
                            if (err4) return db.rollback(() => callback(err4));
                            callback(null, caseResult);
                        });
                    }
                );
            }
        );
    });
};

exports.updateCase = (id, title, description, status, callback) => {
    db.query(
        "UPDATE Case_Details SET title = ?, description = ?, status = ? WHERE case_id = ?",
        [title, description, status, id],
        callback
    );
};

exports.deleteCase = (id, callback) => {
    // Delete assignments and FIRs first due to foreign keys
    db.query("DELETE FROM Case_Assignment WHERE case_id = ?", [id], (err) => {
        if (err) return callback(err);
        db.query("DELETE FROM FIR WHERE case_id = ?", [id], (err2) => {
            if (err2) return callback(err2);
            db.query("DELETE FROM Case_Details WHERE case_id = ?", [id], callback);
        });
    });
};

exports.assignCase = (case_id, officer_id, callback) => {
    db.query(
        "INSERT INTO Case_Assignment (case_id, officer_id) VALUES (?, ?)",
        [case_id, officer_id],
        callback
    );
};