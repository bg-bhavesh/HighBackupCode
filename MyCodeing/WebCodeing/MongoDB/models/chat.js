const mongoose = require("mongoose");

//Schema Design
const chatSchema = new mongoose.Schema({
  from: {
    type: String,
    require: true,
  },
  to: {
    type: String,
    require: true,
  },
  msg: {
    type: String,
    maxLength: 100,
  },
  created_at: {
    type: Date,
    require: true,
  },
});

//we Created the chats Collection's
const Chat = mongoose.model("Chat", chatSchema);

// Exports the Schema... to index.js
module.exports = Chat;
