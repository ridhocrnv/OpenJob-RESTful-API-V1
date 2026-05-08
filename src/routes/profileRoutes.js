const express = require('express');
const auth = require('../middlewares/auth');
const {
    getProfile,
    getProfileApplications,
    getProfileBookmarks
} = require('../controllers/profileController');

const router = express.Router();

router.get('/', auth, getProfile);
router.get('/applications', auth, getProfileApplications);
router.get('/bookmarks', auth, getProfileBookmarks);

module.exports = router;