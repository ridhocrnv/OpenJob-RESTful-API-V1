const express = require('express');
const auth = require('../middlewares/auth');
const {
    addCompany,
    getAllCompanies,
    getCompanyById,
    updateCompany,
    deleteCompany
} = require('../controllers/companyController');

const router = express.Router();

router.post('/', auth, addCompany);
router.get('/', getAllCompanies);
router.get('/:id', getCompanyById);
router.put('/:id', auth, updateCompany);
router.delete('/:id', auth, deleteCompany);

module.exports = router;