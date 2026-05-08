const express = require('express');
const auth = require('../middlewares/auth');
const {
    addApplication,
    getAllApplications,
    getApplicationById,
    getApplicationsByUser,
    getApplicationsByJob,
    updateApplicationStatus,
    deleteApplication
} = require('../controllers/applicationController');

const router = express.Router();

router.post('/', auth, addApplication);
router.get('/', auth, getAllApplications);
router.get('/user/:userId', auth, getApplicationsByUser);
router.get('/job/:jobId', auth, getApplicationsByJob);
router.get('/:id', auth, getApplicationById);
router.put('/:id', auth, updateApplicationStatus);
router.delete('/:id', auth, deleteApplication);

module.exports = router;