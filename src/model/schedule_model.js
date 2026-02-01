const mongoose = require("mongoose");

const dataSchema = new mongoose.Schema(
  {
    guid: {
      required: true,
      type: String,
    },
    guid_user: {
      type: String,
      default: "",
    },
    guid_device: {
      type: String,
      default: "",
    },
    name_schedule: {
      type: String,
      default: "",
    },
    time: {
      type: String,
      default: "",
    },
    payload: {
      type: String,
      default: "",
    },
    status: {
      type: Number,
      default: 0,
    },
    dimmer: {
      type: Number,
      default: 0,
    },
  },
  {
    versionKey: false,
  }
);

module.exports = mongoose.model("schedule", dataSchema);
