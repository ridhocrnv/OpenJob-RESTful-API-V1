const UserRepository = require('../repositories/userRepositories');
const Joi = require('joi');

const registerUserSchema = Joi.object({
    name: Joi.string().trim().min(3).max(100).required(),
    email: Joi.string().email().trim().required(),
    password: Joi.string().min(6).required(),
    role: Joi.string().valid('user').default('user')
});

const register = async (req, res, next) => {
    try {
        const { error } = registerUserSchema.validate(req.body);
        if (error) throw { status: 400, message: error.details[0].message };

        const userId = await UserRepository.addUser(req.body);

        res.status(201).json({
            status: 'success',
            data: { id: userId }
        });
    } catch (err) {
        next(err);
    }
};

const getUserById = async (req, res, next) => {
    try {
        // Validasi UUID format dulu sebelum query 
        const isUuid = /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/.test(req.params.id);
        if (!isUuid) throw { status: 404, message: 'User not found' };

        const user = await UserRepository.getUserById(req.params.id);
        if (!user) throw { status: 404, message: 'User not found' };

        res.status(200).json({ status: 'success', data: user });
    } catch (err) {
        next(err);
    }
};

module.exports = { register, getUserById };