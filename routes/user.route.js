const express = require('express');
const router = express.Router();
const auth = require('../middleware/user.middleware');
const { profil } = require('../controllers/user.controller');

router.get('/:id', profil);

module.exports = router;