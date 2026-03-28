const express = require("express");
const app = express();
let PORT = 8080;
const nodemailer = require("nodemailer");

//for parse the data
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// For the EJS_Views folder;
const path = require("path");
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,
  secure: false, //SRARTTLS for the online host
  auth: {
    user: "bhaveshganwani37@gmail.com",
    pass: "lzxywvgpucwnlhdx",
  },
});

app.post("/sendMail", async (req, res) => {
  try {
    const { gmail } = req.body;
    console.log(gmail);
    const info = await transporter.sendMail({
      from: '"Bhavesh Ganwani"<bhaveshganwani37@gmail.com>',
      to: gmail,
      subject: "this is practice mail",
      text: "Kal Collage aana",
    });
    res.send("mail SEND Successfully");
  } catch (err) {
    console.log("can't send Mail" + err);
  }
});

app.get("/", (req, res) => {
  res.render("mail.ejs");
});
app.listen(PORT, () => {
  console.log("sever is Starting" + PORT);
});
