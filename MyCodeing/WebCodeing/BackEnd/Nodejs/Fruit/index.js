const apple = require("./apple");
const banana = require("./banana");
const orange = require("./orange");

// module.exports.AllFruit = { apple, banana, orange }; // object - for in
module.exports.AllFruit = [apple, banana, orange]; //array - foreach
