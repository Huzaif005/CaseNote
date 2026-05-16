const express = require('express');
const router = express.Router();
const controller = require('../controllers/firController');

router.post('/add', controller.addFIR);

module.exports = router;