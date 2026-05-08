const BookmarkRepository = require('../repositories/bookmarkRepositories');
const Joi = require('joi');

const createBookmark = async (req, res, next) => {
    try {
        const { jobId } = req.params;
        const userId = req.user.id;

        const bookmarkId = await BookmarkRepository.addBookmark({
            user_id: userId,
            job_id: jobId
        });

        res.status(201).json({
            status: 'success',
            data: { id: bookmarkId }
        });
    } catch (err) {
        next(err);
    }
};

const getBookmarkById = async (req, res, next) => {
    try {
        const bookmark = await BookmarkRepository.getBookmarkById(req.params.id);
        if (!bookmark) throw { status: 404, message: 'Bookmark not found' };

        res.json({
            status: 'success',
            data: bookmark
        });
    } catch (err) {
        next(err);
    }
};

const deleteBookmark = async (req, res, next) => {
    try {
        const { jobId } = req.params;
        const userId = req.user.id;

        const result = await BookmarkRepository.deleteBookmark(userId, jobId);
        if (!result) throw { status: 404, message: 'Bookmark not found' };

        res.json({
            status: 'success',
            message: 'Bookmark deleted successfully'
        });
    } catch (err) {
        next(err);
    }
};

const getUserBookmarks = async (req, res, next) => {
    try {
        const bookmarks = await BookmarkRepository.getUserBookmarks(req.user.id);
        res.json({
            status: 'success',
            data: { bookmarks }
        });
    } catch (err) {
        next(err);
    }
};

module.exports = {
    createBookmark,
    getBookmarkById,
    deleteBookmark,
    getUserBookmarks
};