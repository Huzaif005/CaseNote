const express = require('express');
const router = express.Router();
const controller = require('../controllers/caseController');

router.get('/', controller.getCases);
router.post('/add', controller.addCaseWithCriminal);
router.put('/update/:id', controller.updateCase);
router.delete('/delete/:id', controller.deleteCase);
router.post('/assign', controller.assignCase);

module.exports = router;