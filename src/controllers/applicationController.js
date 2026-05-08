const ApplicationRepository = require('../repositories/applicationRepositories');
const Joi = require('joi');

const UUID_REGEX = /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/;

const applicationSchema = Joi.object({
    user_id: Joi.string().uuid().required(),
    job_id: Joi.string().uuid().required(),
    status: Joi.string().valid('pending', 'accepted', 'rejected').default('pending')
});

const addApplication = async (req, res, next) => {
    try {
        const { error, value } = applicationSchema.validate(req.body, { stripUnknown: true });
        if (error) throw { status: 400, message: error.details[0].message };

        const id = await ApplicationRepository.addApplication(value);
        res.status(201).json({ status: 'success', data: { id } });
    } catch (err) {
        next(err);
    }
};

const getAllApplications = async (req, res, next) => {
    try {
        const applications = await ApplicationRepository.getAllApplications();
        res.status(200).json({ status: 'success', data: { applications } });
    } catch (err) {
        next(err);
    }
};

const getApplicationById = async (req, res, next) => {
    try {
        if (!UUID_REGEX.test(req.params.id)) {
            throw { status: 404, message: 'Application not found' };
        }
        const application = await ApplicationRepository.getApplicationById(req.params.id);
        if (!application) throw { status: 404, message: 'Application not found' };

        res.status(200).json({ status: 'success', data: application });
    } catch (err) {
        next(err);
    }
};

const getApplicationsByUser = async (req, res, next) => {
    try {
        if (!UUID_REGEX.test(req.params.userId)) {
            return res.status(200).json({ status: 'success', data: { applications: [] } });
        }
        const applications = await ApplicationRepository.getApplicationsByUser(req.params.userId);
        res.status(200).json({ status: 'success', data: { applications: applications || [] } });
    } catch (err) {
        next(err);
    }
};

const getApplicationsByJob = async (req, res, next) => {
    try {
        if (!UUID_REGEX.test(req.params.jobId)) {
            return res.status(200).json({ status: 'success', data: { applications: [] } });
        }
        const applications = await ApplicationRepository.getApplicationsByJob(req.params.jobId);
        res.status(200).json({ status: 'success', data: { applications: applications || [] } });
    } catch (err) {
        next(err);
    }
};

const updateApplicationStatus = async (req, res, next) => {
    try {
        if (!UUID_REGEX.test(req.params.id)) {
            throw { status: 404, message: 'Application not found' };
        }
        const { status } = req.body;
        if (!status) throw { status: 400, message: 'Status is required' };

        const application = await ApplicationRepository.updateApplicationStatus(req.params.id, status);
        if (!application) throw { status: 404, message: 'Application not found' };

        res.status(200).json({ status: 'success', message: 'Application status updated successfully' });
    } catch (err) {
        next(err);
    }
};

const deleteApplication = async (req, res, next) => {
    try {
        if (!UUID_REGEX.test(req.params.id)) {
            throw { status: 404, message: 'Application not found' };
        }
        const application = await ApplicationRepository.deleteApplication(req.params.id);
        if (!application) throw { status: 404, message: 'Application not found' };

        res.status(200).json({ status: 'success', message: 'Application deleted successfully' });
    } catch (err) {
        next(err);
    }
};

module.exports = {
    addApplication,
    getAllApplications,
    getApplicationById,
    getApplicationsByUser,
    getApplicationsByJob,
    updateApplicationStatus,
    deleteApplication
};