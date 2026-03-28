const express = require("express");
const app = express();
// console.log(app);

let port = 3000;
app.listen(port, () => {
  console.log("App is listenig for the port...." + port);
});

// routing path's
app.get("/", (req, res) => {
  res.send("You are connect to the root path");
  console.log("Request connect to Root Path");
});

// app.get("/apple", (req, res) => {
//   res.send("connect to the apple");
//   console.log("Request Greented for the apple");
// });

// app.get("/banana", (req, res) => {
//   res.send("connect to the banana");
//   console.log("Request Greented for the banana");
// });

// app.get("/orange", (req, res) => {
//   res.send("connect to the orange");
//   console.log("Request Greented for the orange");
// });

// // use same like post request

// app.use((req, res) => {
//   res.send("NOT FOUND..!");
//   console.log("NOT ROOT PATH...!");
// });

// request paramete's
// app.get("/:username/:id", (req, res) => {
//   console.log(req.params);
//   let { username: userName, id } = req.params;
//   let htmlstr = `<h1>wellCome to our page @${userName}..!</h1>`;
//   res.send(htmlstr); // work with   http://localhost:3000/microsoft/123
// });

// search query
//serch q=like google

app.get("/search", (req, res) => {
  console.log(req.query);
  let { q } = req.query;
  if (!q) {
    console.log("wrong query search");
  }
  let query = `<h1>search for query : ${q}</h1>`;
  res.send(query); //work with  http://localhost:3000/search?q=orange
});

// app.use((req, res) => {
//   res.send({ name: "bhaesh", age: 21, pokemon: "chrizoid" });
//   // use also send the html tages
//   console.log("We sand a Request");
// });
