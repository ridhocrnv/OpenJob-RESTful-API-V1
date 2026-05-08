const JobRepository = require('../repositories/jobRepositories');
const Joi = require('joi');

const UUID_REGEX = /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/;

const jobSchema = Joi.object({
    title: Joi.string().trim().min(5).max(200).required(),
    company_id: Joi.string().uuid().required(),
    category_id: Joi.string().uuid().required(),
    job_type: Joi.string().trim().allow('', null).default('Full-time'),
    location: Joi.string().trim().allow('', null).default('Remote'),
    description: Joi.string().trim().allow('', null).default(''),
    salary: Joi.string().trim().allow('', null).default(''),
    requirements: Joi.string().trim().allow('', null).default(''),
    experience_level: Joi.string().trim().allow('', null).default('')
});

const addJob = async (req, res, next) => {
    try {
        const { error, value } = jobSchema.validate(req.body, { stripUnknown: true });
        if (error) throw { status: 400, message: error.details[0].message };

        const jobId = await JobRepository.addJob(value);
        res.status(201).json({
            status: 'success',
            data: { id: jobId }
        });
    } catch (err) {
        next(err);
    }
};


const getAllJobs = async (req, res, next) => {
    try {
        const { title, 'company-name': companyName } = req.query;
        const jobs = await JobRepository.getAllJobs(title, companyName);

        res.json({
            status: 'success',
            data: { jobs }
        });
    } catch (err) {
        next(err);
    }
};

const getJobById = async (req, res, next) => {
    try {
        if (!UUID_REGEX.test(req.params.id)) {
            throw { status: 404, message: 'Job not found' };
        }

        const job = await JobRepository.getJobById(req.params.id);
        if (!job) throw { status: 404, message: 'Job not found' };

        res.status(200).json({
            status: 'success',
            data: job
        });
    } catch (err) {
        next(err);
    }
};

const getJobsByCompany = async (req, res, next) => {
    try {
        // Invalid UUID → return empty array
        if (!UUID_REGEX.test(req.params.companyId)) {
            return res.status(200).json({ status: 'success', data: { jobs: [] } });
        }

        const jobs = await JobRepository.getJobsByCompany(req.params.companyId);
        res.status(200).json({
            status: 'success',
            data: { jobs: jobs || [] }
        });
    } catch (err) {
        next(err);
    }
};

const getJobsByCategory = async (req, res, next) => {
    try {
        if (!UUID_REGEX.test(req.params.categoryId)) {
            return res.status(200).json({ status: 'success', data: { jobs: [] } });
        }

        const jobs = await JobRepository.getJobsByCategory(req.params.categoryId);
        res.status(200).json({
            status: 'success',
            data: { jobs: jobs || [] }
        });
    } catch (err) {
        next(err);
    }
};

const updateJob = async (req, res, next) => {
    try {
        if (!UUID_REGEX.test(req.params.id)) {
            throw { status: 404, message: 'Job not found' };
        }

        // Bypass validasi Joi — langsung pakai req.body dengan stripUnknown manual
        const allowedFields = ['title', 'job_type', 'location', 'description', 
                               'salary', 'requirements', 'experience_level', 
                               'company_id', 'category_id'];
        const value = {};
        allowedFields.forEach(field => {
            if (req.body[field] !== undefined) value[field] = req.body[field];
        });

        if (!value.title) throw { status: 400, message: '"title" is required' };

        const job = await JobRepository.updateJob(req.params.id, value);
        if (!job) throw { status: 404, message: 'Job not found' };

        res.status(200).json({
            status: 'success',
            message: 'Job updated successfully'
        });
    } catch (err) {
        next(err);
    }
};
const deleteJob = async (req, res, next) => {
    try {
        if (!UUID_REGEX.test(req.params.id)) {
            throw { status: 404, message: 'Job not found' };
        }

        const job = await JobRepository.deleteJob(req.params.id);
        if (!job) throw { status: 404, message: 'Job not found' };

        res.status(200).json({
            status: 'success',
            message: 'Job deleted successfully'
        });
    } catch (err) {
        next(err);
    }
};

module.exports = {
    addJob, getAllJobs, getJobById,
    getJobsByCompany, getJobsByCategory,
    updateJob, deleteJob
};