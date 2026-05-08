const express = require('express');
const auth = require('../middlewares/auth');
const {
    addCategory,
    getAllCategories,
    getCategoryById,
    updateCategory,
    deleteCategory
} = require('../controllers/categoryController');

const router = express.Router();

router.post('/', auth, addCategory);
router.get('/', getAllCategories);
router.get('/:id', getCategoryById);
router.put('/:id', auth, updateCategory);
router.delete('/:id', auth, deleteCategory);

module.exports = router;