// // let a = 23+23;
// // console.log(a);

// console.log(process.argv);

let args = process.argv;
console.log("hello ", args.slice(4)); // return empty array

for (let i = 2; i < args.length; i++) {
  console.log("hii " + args[i]);
}

const name = process.argv[2];

if (name) {
  console.log("Kemchoo ", name);
} else {
  console.log("Please provide a name!");
}
