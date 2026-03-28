// Mongoose Package
const mongoose = require("mongoose");

// Model Required listing
const Listing = require("../models/listing.js");

// required the data.js
const instData = require("./data");

// Mongoose Connection
let MONGO_URL = "mongodb://127.0.0.1:27017/BigData";
async function main() {
  try {
    await mongoose.connect(MONGO_URL);
    console.log("Databses Connected");
  } catch (err) {
    console.error("Error: " + err.message);
  }
}
main();

const initDB = async () => {
  await Listing.deleteMany({});
  await Listing.insertMany(instData.data);
  console.log(" New Data inserted Sucessfully");
};

initDB();
