//Express Package
const express = require("express");
const app = express();

const port = 3000;

//Faker Package
const { faker } = require("@faker-js/faker");

//Mysql Package
const mysql = require("mysql2");

//Method-Override Packages
const methodOverride = require("method-override");
app.use(methodOverride("_method"));

// For views Folders
app.set("view engine", "ejs");
const path = require("path");
app.set("views", path.join(__dirname, "views"));

//data parese
app.use(express.urlencoded({ extended: true }));

//For Public folder
app.use(express.static("public"));
app.use(express.static(path.join(__dirname, "public")));

// Connection is created
const connection = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "bhavesh26",
  database: "datafull",
  connectionLimit: 20,
  waitForConnections: true,
  queueLimit: 0,
});

// insert new data in user
// let q = "INSERT INTO user (id, username, email, password) VALUES ?";
// let user = ["123", "abc", "abc@email", "abc"];   //user this.... VALUES (?, ?, ?, ?);

//Note if we insert the nested array we use the single ? and use query with = []
let user = [
  // ["u1", "bhavesh", "bhavesh@gmail.com", "pass1"],
  // ["u2", "alex", "alex@gmail.com", "pass2"],
  // ["u3", "sam", "sam@gmail.com", "pass3"],
  // ["u4", "mayank", "mayank@gmail.com", "pass4"],
  // ["u5", "pink", "pink@gmail.com", "pass5"],
  ["u6", "blue", "blue@gmail.com", "pass6"],
  ["u7", "red", "red@gmail.com", "pass7"],
];

let data = [];

let getRamdomUser = () => {
  return [
    faker.string.uuid(),
    faker.internet.username(),
    faker.internet.email(),
    faker.internet.password(),
  ]; // now we are return the arr
};

// generated 100 fack's data
// for (let i = 0; i < 100; i++) {
//   data.push(getRamdomUser());
// }

// this is do when we want's to insert the both the faker and user array data in MYSQL
let AllData = [...data, ...user];

// connection.query(q, [AllData], (err, result, field) => {
//   try {
//     if (err) throw err;
//     console.log(result);
//   } catch (err) {
//     console.log(err);
//   }
// });
// connection.end();

//user route..
app.get("/users", (req, res) => {
  let q1 = "SELECT COUNT(*) AS totalusers FROM user";

  connection.query(q1, (err, countResult) => {
    if (err) {
      console.log(err);
      return res.status(500).send("Database Error");
    }

    const count = countResult[0].totalusers;

    let q2 = "SELECT * FROM user ORDER BY created_at DESC";

    connection.query(q2, (err, dataResult) => {
      if (err) {
        return res.status(500).send("Internal Server Error");
      }

      res.status(200).render("details.ejs", {
        data: dataResult,
        count: count,
      });
    });
  });
});

//  user's id get by click..
app.get("/users/:id/edit", (req, res) => {
  const { id } = req.params; // get id which i clicked
  let q = "SELECT * FROM user WHERE id = ?";
  connection.query(q, [id], (err, result) => {
    if (err) {
      return res.status(500).send("Database Error");
    }

    if (result.length === 0) {
      return res.status(404).send("User Not Found");
    }

    res.status(200).render("edit.ejs", { user: result[0] });

    console.log(result);
  });
});

//Edit Users Name with PATCH resquest
app.patch("/users/:id", (req, res) => {
  const { id } = req.params;
  const { username, password } = req.body;

  let q1 = "SELECT * FROM user WHERE id = ?";

  connection.query(q1, [id], (err, result) => {
    if (err) {
      return res.status(500).send("Database Error");
    }

    if (result.length === 0) {
      return res.status(404).send("User Not Found");
    }

    let user = result[0];

    if (password !== user.password) {
      return res.status(401).send("Wrong Password");
    }

    let q = "UPDATE user SET username = ? WHERE id = ?";

    connection.query(q, [username, id], (err, result) => {
      if (err) return res.status(500).send("User Already Exist");
      res.redirect("/users");
    });
  });
});

//Delete user based on id... DELETE request;
app.delete("/users/:id", (req, res) => {
  const { id } = req.params;
  let q = "DELETE FROM user WHERE id = ?";
  connection.query(q, [id], (err, result) => {
    if (err) {
      return res.status(500).send("Delete Failed");
    }

    if (result.affectedRows === 0) {
      return res.status(404).send("User Not Found");
    }

    res.redirect("/users");
  });
});

// get password
app.get("/users/:id/pass", (req, res) => {
  const { id } = req.params;
  let q = "SELECT * FROM user WHERE id = ?";
  connection.query(q, [id], (err, result) => {
    if (err) {
      return res.status(500).send("Databases Error");
    }

    if (result.length === 0) {
      return res.status(404).send("User not Found");
    }

    res.render("getPass.ejs", { ans: result[0] });
  });
});

//Gmail Verify....
app.post("/users/:id/verify", (req, res) => {
  const { id } = req.params;
  const { email } = req.body;
  let q = "SELECT * FROM user WHERE id = ?";

  connection.query(q, [id], (err, result) => {
    if (err) {
      return res.status(501).send("Database Error");
    }

    if (result.length === 0) {
      return res.status(404).send("User not found");
    }

    let user = result[0];

    if (email === user.email) {
      res.render("password.ejs", { v: user });
    } else {
      return res.status(401).send("Verification Failed...!");
    }
  });
});

//Adding the usere
app.get("/users/add", (req, res) => {
  res.render("add.ejs");
});

app.post("/users/all", (req, res) => {
  let { id, username, email, password } = req.body;

  id = id.trim();
  username = username.trim();
  email = email.trim().toLowerCase();
  password = password.trim();

  let q = "SELECT email FROM user WHERE email = ?";

  connection.query(q, [email], (err, result) => {
    if (err) {
      console.log(err);
      return res.send("Database error");
    }

    if (result.length > 0) {
      return res.send(" Email already exists");
    }

    let q1 = "INSERT INTO user (id,username,email,password) VALUES (?,?,?,?)";
    connection.query(q1, [id, username, email, password], (err, result) => {
      if (err) {
        console.log(err);
        return res.send("id Alrady Exists");
      }
      res.redirect("/users");
    });
  });
});

app.listen(port, () => {
  console.log("app is listen to Port :", port);
});

process.on("uncaughtException", (err) => {
  console.error("uncaught Exception", err.message);
});
