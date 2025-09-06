const express = require('express');

const router = express.Router();
// controller path
const jobApplicationController = require('../controllers/JobApplicationController');
const authMiddleware = require('../middleware/authMiddleware')

router.post('/addjobApplication', authMiddleware, jobApplicationController.createJobApplication);
router.get('/getjobapplication', jobApplicationController.getAllJobApplication)
router.get('/getjobapplication', jobApplicationController.getAllJobApplication)
module.exports = router;