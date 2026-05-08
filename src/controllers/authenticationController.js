const UserRepository = require('../repositories/userRepositories');
const AuthenticationRepository = require('../repositories/authenticationRepository');
const { generateAccessToken, generateRefreshToken, verifyRefreshToken } = require('../utils/tokenManager');
const Joi = require('joi');

const loginSchema = Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().required()
});

const login = async (req, res, next) => {
    try {
        const { error } = loginSchema.validate(req.body);
        if (error) throw { status: 400, message: error.details[0].message };

        const user = await UserRepository.verifyUserCredential(req.body.email, req.body.password);

        const accessToken = generateAccessToken({ id: user.id });
        const refreshToken = generateRefreshToken({ id: user.id });

        const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
        await AuthenticationRepository.addRefreshToken(refreshToken, user.id, expiresAt);

        res.json({ status: 'success', data: { accessToken, refreshToken } });
    } catch (err) {
        next(err);
    }
};

const refreshToken = async (req, res, next) => {
    try {
        const { refreshToken } = req.body;

        if (!refreshToken) throw { status: 400, message: 'Refresh token is required' };

        let payload;
        try {
            payload = verifyRefreshToken(refreshToken);
        } catch (err) {
            throw { status: 400, message: 'Invalid or expired refresh token' };
        }

        const isValid = await AuthenticationRepository.checkRefreshTokenExists(refreshToken);
        if (!isValid) throw { status: 400, message: 'Invalid refresh token' };

        const newAccessToken = generateAccessToken({ id: payload.id });
        res.json({ status: 'success', data: { accessToken: newAccessToken } });
    } catch (err) {
        next(err);
    }
};

const logout = async (req, res, next) => {
    try {
        const { refreshToken } = req.body;

        if (!refreshToken) throw { status: 400, message: 'Refresh token is required' };

        const isValid = await AuthenticationRepository.checkRefreshTokenExists(refreshToken);
        if (!isValid) throw { status: 400, message: 'Invalid refresh token' };

        await AuthenticationRepository.deleteRefreshToken(refreshToken);
        res.json({ status: 'success', message: 'Logout successful' });
    } catch (err) {
        next(err);
    }
};

module.exports = { login, refreshToken, logout };