const express = require("express");
const app = express();
let port = 8080;

//for the views_folders
app.set("view engine", "ejs");
const path = require("path");
app.set("views", path.join(__dirname, "views"));

//for the public folders
app.use(express.static("public"));
app.use(express.static(path.join(__dirname, "public")));

//for parse the data
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Generated the unique id
const { v4: uuidv4 } = require("uuid");

//for method override
var methodOverride = require("method-override");
app.use(methodOverride("_method"));

//work start

let posts = [
  {
    id: uuidv4(),
    username: "raju",
    occupation: "Farmer",
    content: "i am farmer",
  },
  {
    id: uuidv4(),
    username: "sohan",
    occupation: "Teacher",
    content: "i am a teacher",
  },
  {
    id: uuidv4(),
    username: "shyam",
    occupation: "businessMan",
    content: "i am a businessMan",
  },
];

app.get("/posts", (req, res) => {
  res.render("index.ejs", { posts });
});

//get the data from the user...
app.get("/posts/new", (req, res) => {
  res.render("newuser.ejs");
});

app.post("/data", (req, res) => {
  let value = req.body;
  console.log(value);
  let { username, occupation, content } = value;
  let id = uuidv4();
  posts.push({ id, username, occupation, content });

  res.redirect("http://localhost:8080/posts");
});

app.get("/posts/:id", (req, res) => {
  let { id } = req.params;
  console.log(id);
  let post = posts.find((els) => id === els.id);
  console.log(post);
  if (post) {
    res.render("show.ejs", { post });
  } else {
    res.render("iderror.ejs");
  }
});

// PATCH-Request-Edit the form
app.get("/posts/:id/edit", (req, res) => {
  let { id } = req.params;
  let post = posts.find((els) => id === els.id);
  res.render("edit.ejs", { post });
});

app.patch("/posts/:id", (req, res) => {
  let { id } = req.params;
  let newcontent = req.body.content;
  let post = posts.find((els) => id === els.id);
  post.content = newcontent;
  console.log(post);
  res.redirect("http://localhost:8080/posts");
});

//delete method

app.delete("/post/:id", (req, res) => {
  let { id } = req.params;
  posts = posts.filter((els) => id !== els.id);
  res.redirect("http://localhost:8080/posts");
});
app.listen(port, () => {
  console.log("app is listen Port : 8080");
});
