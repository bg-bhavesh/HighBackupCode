const express = require("express");
const app = express();
let port = 8080;

let arrAuth = {
  name: "bhavesh",
  password: "1234",
};

// function checkAuth(req, res, next) {
//   const { username, password } = req.params;
//   if (arrAuth.name === username && arrAuth.password === password) {
//     next();
//   } else {
//     res.send("Login faild");
//   }
// }

// app.get("/users/:username/:password", checkAuth, (req, res) => {
//   res.send("Well Come>>>");
// });

//we use the promise where we wait for any respones Not for checking....
function checkAuthA(username, password) {
  return new Promise((resolve, reject) => {
    if (arrAuth.name === username && arrAuth.password === password) {
      resolve("login Success");
    } else {
      reject("invaild Access");
    }
  });
}

async function middleCheck(req, res, next) {
  try {
    const { username, password } = req.params;
    await checkAuthA(username, password);
    next();
  } catch (error) {
    res.send("sever Error");
  }
}

app.get("/admin/:username/:password", middleCheck, (req, res) => {
  res.send("wellCome  users ");
});

app.listen(port, () => {
  console.log("server is stated at Port", port);
});
