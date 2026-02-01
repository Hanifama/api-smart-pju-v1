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
    name: {
      type: String,
    },
    register: {
      type: Boolean,
      default: true,
    },
    status: {
      type: Number,
      default: 0,
    },
    latitude: {
      type: Number,
      default: 0,
    },
    longitude: {
      type: Number,
      default: 0,
    },
    dimmer_presentation: {
      type: Number,
      default: 20,
    },
    image: {
      type: String,
      default: "pju.png",
    },
    actived: {
      type: Boolean,
      default: true,
    },
    create_at: {
      type: Date,
      default: Date.now,
    },
  },
  {
    versionKey: false,
  }
);

module.exports = mongoose.model("device", dataSchema);
