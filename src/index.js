const dotenv = require("dotenv").config();
const express = require("express");
const app = express();
const cors = require("cors");
const morgan = require("morgan");
const cron = require('node-cron');
const worker =require('./worker/schedule');

const routes = require("./route");
const database = require("../src/config");

database.Connection();
app.use(cors());
app.use(express.json());
app.use(
  express.urlencoded({
    extended: true,
  })
);
app.use(express.static(process.env.FILE));
app.use(express.static("static"));
app.use(morgan("dev"));

cron.schedule('0 * * * *', () => {
  worker.Run_Schedule();
});

app.use("/api.v1", routes);
module.exports = app;
