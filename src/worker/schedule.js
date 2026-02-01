const schedule_service = require("../service/schedule_service");
const device_service = require("../service/device_service");
const logger = require("../util/logger");
const moment = require("moment");
const mqtt = require("mqtt");
const devices_model = require("../model/device_model");

const Run_Schedule = async () => {
  const time = moment().format("HH");
  try {
    const schedule = await schedule_service.find_scheduleTime(time);
    const devices = await device_service.findAll();
    if (schedule.length == 0) {
      logger.info("No schedule yet...!");
    } else {
      logger.info("Running schedule...");
      logger.info("Running schedule info...");
      for (let i = 0; i < schedule.length; ++i) {
        logger.info("Schedule Name:" + schedule[i].name_schedule);
        logger.info("Schedule Device:" + schedule[i].guid_device);
        logger.info("Schedule Payload:" + schedule[i].payload);

        let Qty = parseInt(devices.length);
        for (let j = 0; j < Qty; j++) {
          Execution_Schedule(schedule[i]);
        }
      }
    }
  } catch (error) {
    console.log(error);
    logger.info("Running schedule Failed...");
  }
};

const Execution_Schedule = async (data) => {
  const { guid_device, dimmer, status, payload } = data;
  logger.info("Execution schedule...");
  try {
    const client = mqtt.connect(process.env.MQTT_HOST, {
      username: process.env.MQTT_USER,
      password: process.env.RMQ_PASS,
      protocolId: "MQTT",
    });
    console.log("Publish:"+guid_device);
    client.on("connect", function () {
      client.publish("Aktuator", payload, {
        qos: 1,
        retain: true,
      });
      client.end();
    });
    await devices_model.findOneAndUpdate(
      {
        guid_device: guid_device,
      },
      {
        status: status,
        dimmer_presentation: dimmer,
      }
    );
  } catch (error) {
    console.log(error);
    logger.info("Execution schedule Failed...");
  }
};

module.exports = { Run_Schedule };
