const express = require("express");
const app = express();
const path = require("path"); // 1 this help to run render from any directory

// console.log(app);
let port = 8080;

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views")); // 1 this help to run render from any directory
app.use(express.static(path.join(__dirname, "public/css"))); // 2 this will applay the css
app.use(express.static(path.join(__dirname, "public/js"))); // 2 this will applay the js

app.get("/ejs", (req, res) => {
  console.log("ejs started...!");
  res.render("home.ejs"); // make the folder with "view" inside this view folder make "home.ejs" file
});

app.get("/", (req, res) => {
  res.send("this is the home");
});

//data passing with ejs
app.get("/rolldice", (req, res) => {
  let rolldie = Math.floor(Math.random() * 6) + 1;
  res.render("rolldice", { rolldie });
});

app.get("/array", (req, res) => {
  let fruits = ["mangoes", "apple", "banana"];
  res.render("array.ejs", { fruits });
  console.log("Passing data to ejs is success ");
});

app.get("/id/:username", (req, res) => {
  let follow = ["aman", "ridhi", "vijay", "micky", "barman"]; // interpolation code check
  let { username } = req.params;
  res.render("instagram", { username, follow });
  console.log(`PAGE of @${username}`);
});

app.get("/data/:username", (req, res) => {
  const { username } = req.params;
  const instadata = require("./data.json");
  console.log(instadata);
  let data = instadata[username];
  if (data) {
    res.render("instadata.ejs", { data });
    console.log("Search For : " + data.name);
  } else {
    res.render("errorInsta.ejs", { instadata });
  }
});

app.listen(port, () => {
  console.log(`Port is listen : ${port}`);
});
