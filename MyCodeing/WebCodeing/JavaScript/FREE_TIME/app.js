// console.log(123-"abc"); // Nan
// console.log(123+"abc") //123abc
// console.log(NaN+undefined); // NaN

// prompt and aleart
// let ans = prompt("Hii bhavesh");
// let ans1 = ans.trim()
// console.log(` your ans is the ${ans1}`)


let str = "bhavesh";
let revers = ""
for (let els of str){
 revers = els+revers
}
console.log(revers);


let str1 = "tansih";
let rev = str1.split("").reverse().join("");
console.log(rev);


let str2 = "vijay";
str2.slice(1);