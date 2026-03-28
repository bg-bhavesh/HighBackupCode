// Express Package
const express = require("express");
const app = express();

//Method-override Package
const methodOverride = require("method-override");
app.use(methodOverride("_method"));

//Port no..
let port = 8080;

// Mongoose Package
const mongoose = require("mongoose");

//Views Folder..
const path = require("path");
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

//Ejs-Mate Pcakage
const ejsMate = require("ejs-mate");
app.engine("ejs", ejsMate);

//public folder
app.use(express.static(path.join(__dirname, "/public")));

//Parse the data
app.use(express.urlencoded({ extended: true }));

// Model Required listing
const Listing = require("./models/listing.js");

//Custome Error class
const ExpressError = require("./utils/CustomError.js");

//WrapAsync Error
const WrapAsync = require("./utils/wrapAsync.js");

//Server side Validation Schema
const { serverValidateSchema } = require("./schema.js");

// Mongoose Connection
let MONGO_URL = "mongodb://127.0.0.1:27017/BigData";
async function main() {
  try {
    await mongoose.connect(MONGO_URL);
    console.log("Databses Connected");
  } catch (err) {
    console.error("Error: " + err.message);
  }
}
main();

//server validate function as middlerware
function serverValidate(req, res, next) {
  let { error } = serverValidateSchema.validate(req.body);
  if (error) {
    let errMsg = error.details[0].message;
    console.log(errMsg);
    return next(new ExpressError(404, errMsg));
  } else {
    next();
  }
}

// // listing Route
// app.get("/DemoListing", async (req, res) => {
//   const SampleData = new Listing({
//     title: "My new Villa",
//     description: "By the biche",
//     price: 12000,
//     location: "Goa",
//     country: "India",
//   });
//   const saved = await SampleData.save();
//   console.log("sample was saved", saved);
//   res.send("sample data insrted");
// });

// display the list route-A...
app.get(
  "/Listing",
  WrapAsync(async (req, res) => {
    const allListing = await Listing.find({}); //
    res.render("listing/allListing.ejs", { allListing });
    // console.log(allListing);
  }),
);

//creat list Route-C1
app.get("/Listing/new", (req, res) => {
  res.render("listing/creatList.ejs");
});

// show Listing Route-B...
app.get(
  "/Listing/:id",
  WrapAsync(async (req, res, next) => {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return next(new ExpressError(400, "Invalid ID format"));
    }
    const List = await Listing.findById(id);
    if (!List) {
      return next(new ExpressError(404, "Listing Is Not Found"));
    }
    res.render("listing/show.ejs", { List });
  }),
);

//Add in the list Route-C2...
app.post(
  "/Listing",
  serverValidate,
  WrapAsync(async (req, res) => {
    //this is the long way make the this valuse by Listing objest in creatList.ejs
    // const {title,discription,image,price,location,country} = req.body
    const alllist = new Listing(req.body.Listing);
    await alllist.save();
    res.redirect("/Listing");
  }),
);

// get the value's to Update route-D1
app.get(
  "/Listing/:id/edit",
  WrapAsync(async (req, res, next) => {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return next(new ExpressError(400, "Invalid ID format"));
    }
    const alllist = await Listing.findById(id);
    if (!alllist) {
      return next(new ExpressError(404, "Listing Is Not Found"));
    }
    res.render("listing/edit.ejs", { alllist });
  }),
);

//Updated List Route-D2...
app.put(
  "/Listing/:id",
  serverValidate,
  WrapAsync(async (req, res, next) => {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return next(new ExpressError(400, "Invalid ID format"));
    }
    const updated = req.body.Listing;
    const ans = await Listing.findByIdAndUpdate(id, updated, { new: true });

    if (!ans) {
      return next(new ExpressError(404, "Listing Is Not Found"));
    }
    // console.log(ans);
    res.redirect("/Listing");
  }),
);

//Delete Route-E...
app.delete(
  "/Listing/:id",
  WrapAsync(async (req, res, next) => {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return next(new ExpressError(400, "Invalid ID format"));
    }
    let deleted = await Listing.findByIdAndDelete(id);
    if (!deleted) {
      return next(new ExpressError(404, "Listing Not Found"));
    }
    res.redirect("/Listing");
  }),
);

// home Route...
app.get("/", (req, res) => {
  res.redirect("/Listing");
});

app.use((req, res) => {
  res.status(404).render("listing/PageError.ejs");
});

app.use((err, req, res, next) => {
  let { statusCode = 500, message = "Internal Server Error" } = err;
  res.status(statusCode).render("listing/middlewareError.ejs", { message });
});

app.listen(port, () => {
  console.log("server is Listen");
});
