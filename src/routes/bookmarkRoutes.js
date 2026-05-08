const express = require('express');
const auth = require('../middlewares/auth');
const {
    createBookmark,
    getBookmarkById,
    deleteBookmark,
    getUserBookmarks
} = require('../controllers/bookmarkController');

const router = express.Router();

router.post('/:jobId/bookmark', auth, createBookmark);
router.get('/:jobId/bookmark/:id', auth, getBookmarkById);
router.delete('/:jobId/bookmark', auth, deleteBookmark);
router.get('/bookmarks', auth, getUserBookmarks); // /jobs/bookmarks
router.get('/', auth, getUserBookmarks);           // /bookmarks langsung

module.exports = router;