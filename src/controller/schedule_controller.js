let response;
const Service = require("../service/schedule_service");
const Logger = require("../util/logger");
const { requestResponse } = require("../util");

const Create = async (req, res) => {
  const data = req.body;
  try {
    const service = await Service.CreateSchedule(data);
    response = { ...service };
  } catch (error) {
    Logger.error(error);
    response = { ...requestResponse.server_error };
  }
  res.status(response.code).json(response);
};

const Get = async (req, res) => {
  const data = req.body;
  try {
    const service = await Service.GetSchedule(data);
    response = { ...service };
  } catch (error) {
    Logger.error(error);
    response = { ...requestResponse.server_error };
  }
  res.status(response.code).json(response);
};

const Delete = async (req, res) => {
  const guid = req.params.guid;
  try {
    const service = await Service.DeleteSchedule(guid);
    response = { ...service };
  } catch (error) {
    Logger.error(error);
    response = { ...requestResponse.server_error };
  }
  res.status(response.code).json(response);
};
module.exports = {
  Create,
  Get,
  Delete
};
