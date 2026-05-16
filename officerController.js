const officerModel = require('../models/officerModel');

exports.getAll = (req, res) => {
    officerModel.getAllOfficers((err, result) => {
        if (err) return res.status(500).send(err);
        res.json(result);
    });
};

exports.add = (req, res) => {
    const { name, rank, station_id } = req.body;

    officerModel.addOfficer(name, rank, station_id, (err) => {
        if (err) return res.status(500).send(err);
        res.send("Officer added");
    });
};