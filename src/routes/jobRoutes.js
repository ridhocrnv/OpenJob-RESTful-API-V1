const express = require('express');
const auth = require('../middlewares/auth');
const {
    addJob,
    getAllJobs,
    getJobById,
    getJobsByCompany,
    getJobsByCategory,
    updateJob,
    deleteJob
} = require('../controllers/jobController');

const router = express.Router();

router.post('/', auth, addJob);
router.get('/', getAllJobs);
router.get('/company/:companyId', getJobsByCompany);
router.get('/category/:categoryId', getJobsByCategory);
router.get('/:id', getJobById);
router.put('/:id', auth, updateJob);
router.delete('/:id', auth, deleteJob);

module.exports = router;