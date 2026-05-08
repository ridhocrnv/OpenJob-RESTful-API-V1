const jwt = require('jsonwebtoken');
const config = require('../config');

const generateAccessToken = (payload) => {
    return jwt.sign(payload, config.accessTokenKey, {
        expiresIn: config.accessTokenAge,
    });
};

const generateRefreshToken = (payload) => {
    return jwt.sign(payload, config.refreshTokenKey);
};

const verifyRefreshToken = (refreshToken) => {
    return jwt.verify(refreshToken, config.refreshTokenKey);
};

module.exports = {
    generateAccessToken,
    generateRefreshToken,
    verifyRefreshToken,
};