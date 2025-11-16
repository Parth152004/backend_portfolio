const express = require('express');
const router = express.Router();

const { registeruser } = require('../controller/usercontroller');

router.post("/register", registeruser);

module.exports = router;