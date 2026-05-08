const express = require('express');
const { register, getUserById } = require('../controllers/userController');


const router = express.Router();

router.post('/', register);
router.get('/:id', getUserById);

module.exports = router;