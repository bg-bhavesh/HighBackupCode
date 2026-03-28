const express = require("express");
const app = express();
let port = 3000;
app.use(express.urlencoded({ extended: true }));

app.listen(port, () => {
  console.log("app is listen");
});

app.get("/register", (req, res) => {
  const data = req.query;
  const { username: user, password: pass } = data;
  res.send(`Page Come With GET-Request: ${user}`);
  console.log(data);
});

app.post("/register", (req, res) => {
  const data1 = req.body;
  const { username: user, password: pass } = data1;
  res.send(`Page Come With POST-Request: ${user}`);
  console.log(data1);
});
