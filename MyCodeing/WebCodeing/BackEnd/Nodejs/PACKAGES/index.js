let figlet = require("figlet");

figlet("hello ", function (err, data) {
  if (err) {
    console.log("somthing went wrong");
    console.dir(err);
    return;
  }
  console.log(data);
});

// import figlet from "figlet";  // use first "type": "module",

// let style = async () => {
//   try {
//     let data = await figlet("bhavesh");
//     console.log(data);
//   } catch (err) {
//     console.log("Somthing want's wrong", err);
//   }
// };

// style();
