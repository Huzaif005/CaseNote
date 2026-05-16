const express = require('express');
const router = express.Router();
const officerController = require('../controllers/officerController');

router.get('/', officerController.getAll);
router.post('/add', officerController.add);

module.exports = router;