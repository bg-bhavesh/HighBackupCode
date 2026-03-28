//creating of the object liters

 let students = {
    name : "bhavesh",
    age : 12,
    plcaes: ["brawani", "rajpur", "UP", "Indore"],
    friends:"kush",
    1 : "a",
    2 : "b",
    null : " null is convert to the string",
    undefined : "undefined is convert to the string"
};

// let ans = students.name;
// console.log(ans);


// let ans1 = students["age"];
// console.log(ans1);

// let ans2 = students.plcaes[1];
// console.log(ans2);

// conversiton js automaticaly to string 

let str1 = students[1];
console.log(str1)

let str2 = students[2];
console.log(str2)

let str3 = students[null];
console.log(str3)

console.log(students); // display all the literls objectg


// adding and updating and deleting;

let exp1 = students.name = "taman"; // add the exsting value taman instant of bhavesh
console.log(`New value is added instant of Bhavesh ${exp1}`);
console.log(students); 



let exp2 = students.Pokemon = "Charizoid"; // this will add the both the Key and Value;
console.log(`new Key-Pair id added at last ${exp2}`);
console.log(students); 


let exp3 = delete students.age; // this will delet the age property
console.log("Property id deleted " + exp3);
console.log(students); 

students.two = students[2]; // this anothe to change the key with same value
delete students[2]
console.log(students); 
