const jwt = require('jsonwebtoken');
const config = require('../config');

const auth = (req, res, next) => {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({
            status: 'failed',
            message: 'Missing or invalid authorization header'
        });
    }

    const token = authHeader.split(' ')[1];

    try {
        const payload = jwt.verify(token, config.accessTokenKey);
        req.user = payload;
        next();
    } catch (error) {
        return res.status(401).json({
            status: 'failed',
            message: 'Invalid or expired token'
        });
    }
};

module.exports = auth;