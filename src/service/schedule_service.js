const models = require("../model/schedule_model");
const { requestResponse, getRndInteger } = require("../util");
const uuid = require("uuid");

const CreateSchedule = async (data) => {
  try {
    const schedule = await find_schedule(data);
    if (schedule == null) {
      data.guid = uuid.v4();
      await models.create(data);
      return { ...requestResponse.success };
    } else {
      await models.findOneAndUpdate({ guid: schedule.guid }, { $set: data });
      return { ...requestResponse.success };
    }
  } catch (error) {
    console.log(error);
    return (response = { ...requestResponse.failed });
  }
};

const GetSchedule = async (data) => {
  try {
    const schedule = await find_scheduleAll(data);
    return { ...requestResponse.success, schedule };
  } catch (error) {
    return (response = { ...requestResponse.failed });
  }
};

const DeleteSchedule = async (guid) => {
  try {
    await models.findOneAndDelete({ guid:guid})
    return { ...requestResponse.success };
  } catch (error) {
    return (response = { ...requestResponse.failed });
  }
};

const find_schedule = async (data) => {
  return models.findOne({ guid_device: data.guid_device, time: data.time });
};
const find_scheduleAll = async (data) => {
  return models.find({ guid_device: data.guid_device });
};
const find_scheduleTime = async (time) => {
  return models.find({ time:time});
};
module.exports = {
  CreateSchedule,
  GetSchedule,
  find_scheduleTime,
  DeleteSchedule
};
