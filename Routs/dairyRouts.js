const express = require('express');

const router = express.Router();
const { adddairy,getdairy, deleteDairy } = require('../controller/dairycontroller');

router.post("/newdiary", adddairy);
router.get("/getdairy", getdairy);
router.delete("/deletedairy/:id", deleteDairy);

module.exports = router;
