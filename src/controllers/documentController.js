const multer = require('multer');
const path = require('path');
const fs = require('fs');
const DocumentRepository = require('../repositories/documentRepositories');

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        const dir = 'uploads/documents';
        if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
        cb(null, dir);
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + '-' + file.originalname);
    }
});

const upload = multer({ storage });

const uploadDocument = async (req, res, next) => {
    try {
        if (!req.file) throw { status: 400, message: 'No file uploaded' };

        const docId = await DocumentRepository.addDocument({
            user_id: req.user.id,
            filename: req.file.filename,
            original_name: req.file.originalname,
            file_path: req.file.path,
            file_size: req.file.size,
            mime_type: req.file.mimetype,
        });

        res.status(201).json({
            status: 'success',
            data: {
                id: docId,
                filename: req.file.filename,
                original_name: req.file.originalname,
            }
        });
    } catch (err) {
        next(err);
    }
};

const deleteDocument = async (req, res, next) => {
    try {
        const doc = await DocumentRepository.getDocumentById(req.params.id);
        if (!doc) throw { status: 404, message: 'Document not found' };

        if (fs.existsSync(doc.file_path)) {
            fs.unlinkSync(doc.file_path);
        }

        await DocumentRepository.deleteDocument(req.params.id);

        res.status(200).json({
            status: 'success',
            message: 'Document deleted successfully'
        });
    } catch (err) {
        next(err);
    }
};

module.exports = { upload, uploadDocument, deleteDocument };