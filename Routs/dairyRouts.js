const express = require('express');

const router = express.Router();
const { adddairy,getdairy } = require('../controller/dairycontroller');

router.post("/newdiary", adddairy);
router.get("/getdairy", getdairy);

module.exports = router;
