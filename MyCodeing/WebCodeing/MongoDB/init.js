//Mongoose Package
const mongoose = require("mongoose");

//require the Schema chats...
const chat = require("./models/chat.js");

//Connnection Code...
async function main() {
  mongoose.connect("mongodb://127.0.0.1:27017/whatsapp");
}
main()
  .then((result) => {
    console.log("Mongoose Connection");
  })
  .catch((err) => {
    console.log(err);
  });

//Chats Array.. to insert
const allChats = [
  {
    from: "Bhavesh_Ganwani",
    to: "Aryan_Solanki",
    msg: "Kal college aana",
    created_at: new Date(),
  },
  {
    from: "Rohit_Patel",
    to: "Sneha_Shah",
    msg: "Notes share kar dena",
    created_at: new Date(),
  },
  {
    from: "Kunal_Mehta",
    to: "Neha_Verma",
    msg: "Project deadline kya hai?",
    created_at: new Date(),
  },
  {
    from: "Aman_Joshi",
    to: "Pooja_Gupta",
    msg: "Group study kare?",
    created_at: new Date(),
  },
  {
    from: "Harsh_Malhotra",
    to: "Kriti_Singh",
    msg: "Meeting 11 baje hai",
    created_at: new Date(),
  },
  {
    from: "Yash_Trivedi",
    to: "Riya_Kapoor",
    msg: "Assignment submit ho gaya",
    created_at: new Date(),
  },
  {
    from: "Sahil_Chauhan",
    to: "Anjali_Rao",
    msg: "Lecture ka link bhejo",
    created_at: new Date(),
  },
  {
    from: "Nikhil_Aggarwal",
    to: "Simran_Kaur",
    msg: "Aaj lab hai ya nahi?",
    created_at: new Date(),
  },
  {
    from: "Manav_Iyer",
    to: "Tanya_Bansal",
    msg: "Exam prep kaisi chal rahi?",
    created_at: new Date(),
  },
  {
    from: "Aditya_Sharma",
    to: "Ishita_Mishra",
    msg: "Notes mil sakte hai?",
    created_at: new Date(),
  },
];

//  // Insert to db
chat
  .insertMany(allChats)
  .then((result) => {
    console.log("Chat Inserted");
  })
  .catch((err) => {
    conosle.log(err);
  });
