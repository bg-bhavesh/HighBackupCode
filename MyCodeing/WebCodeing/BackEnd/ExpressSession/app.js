const express = require("express");
const app = express();
const session = require("express-session");
const MongoStore = require("connect-mongo");
let port = 8080;

app.use(
  session({
    secret: "DogPassword",
    resave: false,
    saveUninitialized: false,

    //to store session in the Mongodb database;
    //inside this create Put DataBase Name 
    store: MongoStore.create({}),
    cookie: { maxAge: 1000 * 60 * 60 * 2 }, // 1sec * 1min * 1hr * 2 hr
  }),
);

app.get("/", (req, res) => {
  if (req.session.name) {
    res.send(`session is created ${req.session.name}`);
  } else {
    res.send("No session is created");
  }
});

app.get("/set-session", (req, res) => {
  req.session.name = "bhavesh";
  res.send("session is creaed");
});

app.get("/read-session", (req, res) => {
  if (req.session.name) {
    res.send(`session is created ${req.session.name}`);
  } else {
    res.send("No session is created");
  }
});

app.listen(port, () => {
  console.log("Server is Started At Port " + port);
});
