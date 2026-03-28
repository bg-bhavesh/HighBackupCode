// Mongoose Package
const mongoose = require("mongoose");
const Schema = mongoose.Schema;

//Schema Design
const listenSchema = new Schema({
  title: {
    type: String,
    require: true,
  },
  description: {
    type: String,
  },
  image: {
    type: String,
    default:
      "https://pics.freeartbackgrounds.com/midle/Sunset_Background-898.jpg",
    set: (v) =>
      v === ""
        ? "https://pics.freeartbackgrounds.com/midle/Sunset_Background-898.jpg"
        : v,
  },
  price: {
    type: Number,
  },
  location: {
    type: String,
  },
  country: {
    type: String,
  },
});

const Listing = mongoose.model("Listing", listenSchema);

module.exports = Listing;
