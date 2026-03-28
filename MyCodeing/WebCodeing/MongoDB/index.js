//Express Package
const express = require("express");
const app = express();
let port = 8080;

//Mongoose Package
const mongoose = require("mongoose");

//Method-override Package
const methodOverride = require("method-override");
app.use(methodOverride("_method"));

// path...ejs
const path = require("path");
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

//require the Schema chats...
const chat = require("./models/chat.js");

//public folder Css
app.use(express.static(path.join(__dirname, "public")));

//Parse the Data...
app.use(express.urlencoded({ extended: true }));

//Connection code...
async function main() {
  mongoose.connect("mongodb://127.0.0.1:27017/whatsapp");
}
main().then((result) => {
  console.log("Mongoose Connection");
}).catch((err)=>{
  console.log("Error Id Occuse " + err)
})

// //insert data
// const chat1 = new chat({
//   form: "Bhavesh_Ganwani",
//   to: "Aryan_Solanki",
//   msg: "Kal Collage aana",
//   created_at: new Date(),
// });
// chat1
//   .save()
//   .then((result) => {
//     console.log(result);
//   })
//   .catch((err) => {
//     console.log(err);
//   });

//Home Route
app.get("/", (req, res) => {
  res.redirect("/chats");
});

//Chat's Routes
app.get("/chats", async (req, res) => {
  const chats = await chat.find();
  res.render("chats.ejs", { chats });
});

//chats Addings Routs..
app.get("/chats/new", (req, res) => {
  res.render("addChats.ejs");
});

app.post("/Chats", (req, res) => {
  const { from, to, msg } = req.body;
  const inser = new chat({
    from: from,
    to: to,
    msg: msg,
    created_at: new Date(),
  });
  inser
    .save()
    .then((result) => {
      console.log("Chat's Inserted");
    })
    .catch((err) => {
      console.log(err);
    });
  res.redirect("/chats");
});

//edit Route-1
app.get("/Chats/:_id/edit", async (req, res) => {
  const { _id } = req.params;
  console.log("we Get Id : ", _id);
  let ans = await chat.findById(_id); // this funtion search the database we apply the awit & async
  res.render("edit.ejs", { ans });
  // console.log(ans);
});

//update route-1
app.put("/Chats/:id", async (req, res) => {
  let { id } = req.params;
  let { msg: newMsg } = req.body;
  const updateValue = await chat.findByIdAndUpdate(
    id,
    { msg: newMsg },
    { new: true },
    { runValidators: true },
  );
  res.redirect("/chats");
  console.log(updateValue);
});

//deleted route...
app.delete("/Chats/:id/delete", async (req, res) => {
  let { id } = req.params;
  const deleteChats = await chat.findByIdAndDelete(id);
  console.log("Chat Deleted", deleteChats);
  res.redirect("/chats");
});

app.listen(port, () => {
  console.log("server is Start Port :", port, "http://localhost:8080/");
});
