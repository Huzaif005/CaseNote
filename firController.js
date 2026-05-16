const db = require('../db');
const firModel = require('../models/firModel');

exports.addFIR = (req, res) => {
    const { title, description } = req.body;

    db.beginTransaction(err => {
        if (err) return res.status(500).send(err);

        firModel.createCase(title, description, (err, result) => {
            if (err) return db.rollback(() => res.status(500).send(err));

            const caseId = result.insertId;

            firModel.createFIR(caseId, description, (err2) => {
                if (err2) return db.rollback(() => res.status(500).send(err2));

                db.commit(err3 => {
                    if (err3) return db.rollback(() => res.status(500).send(err3));
                    res.send("FIR + Case added");
                });
            });
        });
    });
};