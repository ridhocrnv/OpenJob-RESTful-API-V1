const express = require('express');
const { login, refreshToken, logout } = require('../controllers/authenticationController');

const router = express.Router();

router.post('/', login);
router.put('/', refreshToken);
router.delete('/', logout);

module.exports = router;