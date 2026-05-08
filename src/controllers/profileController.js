const UserRepository = require('../repositories/userRepositories');
const ApplicationRepository = require('../repositories/applicationRepositories');
const BookmarkRepository = require('../repositories/bookmarkRepositories');

const getProfile = async (req, res, next) => {
    try {
        const user = await UserRepository.getUserById(req.user.id);
        res.json({ status: 'success', data: user });
    } catch (err) {
        next(err);
    }
};

const getProfileApplications = async (req, res, next) => {
    try {
        const applications = await ApplicationRepository.getApplicationsByUser(req.user.id);
        res.json({ status: 'success', data: { applications } });
    } catch (err) {
        next(err);
    }
};

const getProfileBookmarks = async (req, res, next) => {
    try {
        const bookmarks = await BookmarkRepository.getUserBookmarks(req.user.id);
        res.json({ status: 'success', data: { bookmarks } });
    } catch (err) {
        next(err);
    }
};

module.exports = { getProfile, getProfileApplications, getProfileBookmarks };