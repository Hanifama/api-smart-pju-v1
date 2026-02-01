const models = require("../model/device_model");
const { requestResponse, getRndInteger } = require("../util");
const uuid = require("uuid");
const mqtt = require("mqtt");
let history = [];
const devices_model = require("../model/device_model");

const add = async (data) => {
  try {
    data.guid = uuid.v4();
    await models.create(data);
    return (response = {
      ...requestResponse.success,
    });
  } catch (error) {
    return (response = {
      ...requestResponse.error_response,
    });
  }
};

const find_device_user = async (data) => {
  const { limit, page, guid_user } = data;
  const condition = {
    limit: limit,
    page: page,
    guid_user: guid_user,
  };
  try {
    const device = await models
      .find(condition)
      .sort({
        create_at: -1,
      })
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .exec();
    const count = await models.find(condition).countDocuments();
    if (device) {
      return (response = {
        ...requestResponse.success,
        totalPages: Math.ceil(count / limit),
        currentPage: page,
        device,
      });
    } else {
      return (response = {
        ...requestResponse.failed,
        device,
      });
    }
  } catch (error) {
    console.log(error);
    return (response = {
      ...requestResponse.failed,
    });
  }
};

const delete_device = async (guid) => {
  try {
    const data_device = await findGuid(guid);
    if (data_device == null) {
      return (response = {
        ...requestResponse.failed,
      });
    } else {
      await models.findOneAndDelete({
        guid: guid,
      });
      return (response = {
        ...requestResponse.success,
      });
    }
  } catch (error) {
    console.log(error);
    return (response = {
      ...requestResponse.failed,
    });
  }
};

const update_device = async (guid, data) => {
  try {
    const device = await findGuid(guid);
    data.status = 1;
    if (device == null) {
      return (response = {
        ...requestResponse.failed,
      });
    } else {
      await models.findOneAndUpdate(
        {
          guid: guid,
        },
        {
          $set: data,
        }
      );
      return (response = {
        ...requestResponse.success,
      });
    }
  } catch (error) {
    return (response = {
      ...requestResponse.failed,
    });
  }
};

const control_device = async (data) => {
  const { guid_device, dimmer, status } = data;
  const payload = guid_device + "#" + status + "#" + dimmer;
  try {
    const devices = await devices_model.find();
    const client = mqtt.connect(process.env.MQTT_HOST, {
      username: process.env.MQTT_USER,
      password: process.env.RMQ_PASS,
      protocolId: "MQTT",
    });
    console.log(devices.length);
    let Qty = parseInt(devices.length);
    for (let i = 0; i < Qty; i++) {
      console.log("Publish:" + i);
      client.on("connect", function () {
        client.publish("Aktuator", payload, {
          qos: 1,
          retain: true,
        });
        client.end();
      });
    }
    await models.findOneAndUpdate(
      {
        guid_device: guid_device,
      },
      {
        status: status,
        dimmer_presentation: dimmer,
      }
    );
    return (response = {
      ...requestResponse.success,
    });
  } catch (error) {
    console.log(error);
    return (response = {
      ...requestResponse.failed,
    });
  }
};

const find_device = async (data) => {
  const { limit, page } = data;
  const condition = {
    limit: limit,
    page: page,
  };
  try {
    const device = await models
      .find(condition)
      .sort({
        create_at: -1,
      })
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .exec();
    const count = await models.find(condition).countDocuments();
    if (device) {
      return (response = {
        ...requestResponse.success,
        totalPages: Math.ceil(count / limit),
        currentPage: page,
        device,
      });
    } else {
      return (response = {
        ...requestResponse.failed,
        device,
      });
    }
  } catch (error) {
    console.log(error);
    return (response = {
      ...requestResponse.failed,
    });
  }
};

const get_history = async (data) => {
  const topic = "website-" + data.guid_device;

  try {
    await mqtt_service(topic);
    return (response = {
      ...requestResponse.success,
      history,
    });
  } catch (error) {
    console.log(error);
    return (response = {
      ...requestResponse.failed,
    });
  }
};

const findGuid = async (guid) => {
  return await models.findOne({
    guid: guid,
  });
};

const mqtt_service = async (topic) => {
  const client = mqtt.connect("mqtt://rmq2.pptik.id/mqtt", {
    username: "/smart_watermeter_dev:smart_watermeter_dev",
    password: "4sTL6XaG*0B",
    protocolId: "MQTT",
  });
  client.on("connect", () => {
    console.log("Connected");
    client.subscribe([topic], () => {
      console.log(`Subscribe to topic '${topic}'`);
    });
  });
  client.on("message", (topic, payload) => {
    let history = [];
    console.log("Received Message:", topic, payload.toString());
    history.push(payload.toString());
    console.log(history);
  });
};

const findAll =async ()=> {
  return await models.find();
}

module.exports = {
  add,
  find_device_user,
  update_device,
  delete_device,
  find_device,
  get_history,
  control_device,
  findAll
};
