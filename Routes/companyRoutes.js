const express = require('express');

const router = express.Router();
// controller path
const companyController = require('../controllers/companyController');
const authMiddleware = require('../middleware/authMiddleware');
const sameUserCheck = require('../middleware/sameUserChecker');

router.post('/createCompany/:userId', authMiddleware,companyController.createCompany);
router.get('/getAllCompany', authMiddleware,companyController.getAllCompany);
router.get('/getCompanyById', authMiddleware,companyController.getCompanyById);
router.put('/adminUpdateStatus', authMiddleware,companyController.updateStatusById);
router.put('/updateCompany', authMiddleware,companyController.updateCompany);

module.exports = router;