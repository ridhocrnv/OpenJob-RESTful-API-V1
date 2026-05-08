const CompanyRepository = require('../repositories/companyRepositories');
const Joi = require('joi');

const companySchema = Joi.object({
    name: Joi.string().trim().min(3).max(100).required(),
    location: Joi.string().trim().min(3).max(100).required(),
    description: Joi.string().trim().max(500).allow('')
});

const addCompany = async (req, res, next) => {
    try {

        // Safety check
        if (!req.body) {
            throw { status: 400, message: 'Request body is required' };
        }

        const { error } = companySchema.validate(req.body);
        if (error) throw { status: 400, message: error.details[0].message };

        const companyId = await CompanyRepository.addCompany(req.body);
        res.status(201).json({
            status: 'success',
            data: { id: companyId }
        });
    } catch (err) {
        next(err);
    }
};

const getAllCompanies = async (req, res, next) => {
    try {
        const companies = await CompanyRepository.getAllCompanies();
        res.json({
            status: 'success',
            data: { companies }
        });
    } catch (err) {
        next(err);
    }
};

const getCompanyById = async (req, res, next) => {
    try {
        const isUuid = /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/.test(req.params.id);
        if (!isUuid) throw { status: 404, message: 'Company not found' };

        const company = await CompanyRepository.getCompanyById(req.params.id);
        if (!company) throw { status: 404, message: 'Company not found' };

        res.status(200).json({ status: 'success', data:company });
    } catch (err) {
        next(err);
    }
};

const updateCompany = async (req, res, next) => {
    try {
        const company = await CompanyRepository.updateCompany(req.params.id, req.body);
        if (!company) throw { status: 404, message: 'Company not found' };

        res.json({
            status: 'success',
            message: 'Company updated successfully'
        });
    } catch (err) {
        next(err);
    }
};

const deleteCompany = async (req, res, next) => {
    try {
        const company = await CompanyRepository.deleteCompany(req.params.id);
        if (!company) throw { status: 404, message: 'Company not found' };

        res.json({
            status: 'success',
            message: 'Company deleted successfully'
        });
    } catch (err) {
        next(err);
    }
};

module.exports = {
    addCompany,
    getAllCompanies,
    getCompanyById,
    updateCompany,
    deleteCompany
};