const caseModel = require('../models/caseModel');

exports.getCases = (req, res) => {
    caseModel.getAllCases((err, result) => {
        if (err) return res.status(500).send(err);
        res.json(result);
    });
};

exports.addCaseWithCriminal = (req, res) => {
    const { title, description, criminalName, criminalAge, criminalAddress, crimeHistory, jailTime } = req.body;
    
    const caseData = { title, description };
    const criminalData = { 
        name: criminalName, 
        age: criminalAge ? parseInt(criminalAge) : null, 
        address: criminalAddress, 
        crime_history: crimeHistory, 
        jail_time: jailTime 
    };

    caseModel.addCaseWithCriminal(caseData, criminalData, (err) => {
        if (err) return res.status(500).send(err);
        res.send("Case and Criminal added successfully");
    });
};

exports.updateCase = (req, res) => {
    const id = req.params.id;
    const { title, description, status } = req.body;

    caseModel.updateCase(id, title, description, status, (err) => {
        if (err) return res.status(500).send(err);
        res.send("Case updated");
    });
};

exports.deleteCase = (req, res) => {
    const id = req.params.id;

    caseModel.deleteCase(id, (err) => {
        if (err) return res.status(500).send(err);
        res.send("Case deleted successfully");
    });
};

exports.assignCase = (req, res) => {
    const { case_id, officer_id } = req.body;

    caseModel.assignCase(case_id, officer_id, (err) => {
        if (err) return res.status(500).send(err);
        res.send("Case assigned");
    });
};