// convert JSON to js-object

let JSONdata =
  '{"fact":"The first formal cat show was held in England in 1871; in America, in 1895.","length":75}';
let data = JSON.parse(JSONdata);
console.log(data.fact);

// convert js-object to JSNO

let pokemon = {
  Pikachu: "elctrict Ttype",
  Charizod: "Fire Type",
  Squtale: "Water Type",
};
let json = JSON.stringify(pokemon);
console.log(json);

// First API call

let url = "https://catfact.ninja/fact";
fetch(url) // the promise req is come use the promise method
  .then((res) => {
    return res.json(); // convert for readable  // parse the data  // return the promise
  })
  .then((data1) => {
    console.log("data 1 : " + data1.fact);
    return fetch(url); // request for new fact
  })
  .then((res) => {
    return res.json(); // convert for readable
  })
  .then((data2) => {
    console.log("data 2 : " + data2.fact);
    return fetch(url); // request for new fact
  })
  .then((res) => {
    return res.json(); // convert for readable
  })
  .then((data3) => {
    console.log("data 3 : " + data3.fact);
    return fetch(url); // request for new fact
  })
  .then((res) => {
    return res.json(); // convert for readable
  })
  .then((data4) => {
    console.log("data 4 : " + data4.fact);
  })
  .catch((error) => {
    console.log("ERROR - :", error);
  });

let a = 2;
let b = 2;
let sum = a + b;
console.log(`a = ${a}`);
console.log(`b = ${b}`);
console.log(`sum of ${a} + ${b} = ` + sum);
