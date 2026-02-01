const express = require("express");
const router = express.Router();
const Controller = require("../../controller/schedule_controller");
const verifyToken = require("../../jwt");

router.post("/add", verifyToken.verifyToken, Controller.Create);
router.post("/get", verifyToken.verifyToken, Controller.Get);
router.delete("/delete/:guid", verifyToken.verifyToken, Controller.Delete);

module.exports = router;
