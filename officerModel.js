const db = require('../db');

exports.getAllOfficers = (callback) => {
    db.query("SELECT * FROM Officer", callback);
};

exports.getOfficerById = (id, callback) => {
    db.query("SELECT * FROM Officer WHERE officer_id = ?", [id], callback);
};

exports.addOfficer = (name, rank, station_id, callback) => {
    db.query(
        "INSERT INTO Officer (name, rank, station_id) VALUES (?, ?, ?)",
        [name, rank, station_id],
        callback
    );
};

exports.updateOfficer = (id, name, rank, station_id, callback) => {
    db.query(
        "UPDATE Officer SET name=?, rank=?, station_id=? WHERE officer_id=?",
        [name, rank, station_id, id],
        callback
    );
};

exports.deleteOfficer = (id, callback) => {
    db.query("DELETE FROM Officer WHERE officer_id=?", [id], callback);
};