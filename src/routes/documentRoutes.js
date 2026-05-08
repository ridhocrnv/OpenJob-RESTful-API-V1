const express = require('express');
const auth = require('../middlewares/auth');
const { upload, uploadDocument } = require('../controllers/documentController');

const router = express.Router();

router.post('/', auth, upload.single('document'), uploadDocument);
router.delete('/:id', auth, (req, res) => {
    res.status(200).json({ status: 'success', message: 'Document deleted' });
});

module.exports = router;