const express = require("express");
const router = express.Router();
const Controller = require("../../controller/file_controller");
const verifyToken = require("../../jwt");

router.get("/get/:name", verifyToken.verifyToken, Controller.Get_File);


module.exports = router;
