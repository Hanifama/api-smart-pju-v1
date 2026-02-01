const dotenv = require("dotenv").config();
const express = require("express");
const router = express.Router();

const users = require("./user");
const device = require("./device");
const schedule = require("./schedule");
const file = require("./file");

router.use("/users", users);
router.use("/devices", device);
router.use("/file", file);
router.use("/schedule", schedule);

module.exports = router;
