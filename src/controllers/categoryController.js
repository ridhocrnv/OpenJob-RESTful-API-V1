const CategoryRepository = require('../repositories/categoryRepositories');
const Joi = require('joi');

const categorySchema = Joi.object({
    name: Joi.string().trim().min(1).max(100).required()
});

const addCategory = async (req, res, next) => {
    try {
        const { error } = categorySchema.validate(req.body);
        if (error) throw { status: 400, message: error.details[0].message };

        const categoryId = await CategoryRepository.addCategory(req.body);

        res.status(201).json({
            status: 'success',
            data: { id: categoryId }
        });
    } catch (err) {
        next(err);
    }
};

const getCategoryById = async (req, res, next) => {
    try {
        const category = await CategoryRepository.getCategoryById(req.params.id);
        
        if (!category) throw { status: 404, message: 'Category not found' };

        res.status(200).json({
            status: 'success',
            data: category
        });
    } catch (err) {
        next(err);
    }
};

const getAllCategories = async (req, res, next) => {
    try {
        const categories = await CategoryRepository.getAllCategories();
        res.status(200).json({
            status: 'success',
            data: { categories: categories || [] }
        });
    } catch (err) {
        next(err);
    }
};

const updateCategory = async (req, res, next) => {
    try {
        const category = await CategoryRepository.updateCategory(req.params.id, req.body);
        if (!category) throw { status: 404, message: 'Category not found' };

        res.status(200).json({
            status: 'success',
            message: 'Category updated successfully'
        });
    } catch (err) {
        next(err);
    }
};

const deleteCategory = async (req, res, next) => {
    try {
        const category = await CategoryRepository.deleteCategory(req.params.id);
        if (!category) throw { status: 404, message: 'Category not found' };

        res.status(200).json({
            status: 'success',
            message: 'Category deleted successfully'
        });
    } catch (err) {
        next(err);
    }
};

module.exports = {
    addCategory,
    getAllCategories,
    getCategoryById,
    updateCategory,
    deleteCategory
};