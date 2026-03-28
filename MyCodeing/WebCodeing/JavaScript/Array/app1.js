// let students = ["cat", "Dog", "Loin", "Tiger"];

// let num = [1,2,3,4,5,6];

// let info=["Dog","Tiger", 2 ,4,100, 600.5, 2.4,]; //Mixed types also Allow

// let ans = info[2];
// console.log(ans);

let info2 = ["cat", "dog", "Monkey","Elephant", "Bird" ,"Rate","Pikachu"];
let friends = ["kush", "luv", "man", "Ayush", "vaibhave","Tamna"];
// info2[0] = "tiger";
// info2[7] = "Bird";
// console.log(JSON.stringify(info2));  // this will retuen the sting in the JSON formate
// console.log(Array.isArray(info2));

let newvalue = prompt("Enter The Arrya Name to Insert at First");

 let ans = info2.unshift(newvalue);
 console.log(`You Insert This at First Position : ${newvalue}`);
console.log(info2);
console.log(`The Lenght Of the Array is now : ${ans}`)

// concatenation of the Array

 let newArray = info2.concat(friends);
 console.log(newArray);

 console.log(`The Lenght Of the Array is now : ${newArray.length}`)

 //reversed the Array

 let revArray = newArray.reverse();
 console.log(revArray);

// slice in the Array 

let cars =["Maruti", "bmw","toyota", "Audi"];

let car1 = cars.slice();
console.log(car1);

let car2 = cars.slice(0,3);
console.log(car2);

// this is array referance

let refe = [1] == [1];
console.log(refe);    // this will return Falese because you creat the new Arr like [1] , [1] so its have the two different addresh so it will compare with the address that why it will return the false value not the true value 

// let ref1 = [2] === [2];
console.log(`this is ${ref1}`);// this will return False , mains same value its okk but it will check the address , that is not same   

let refArr = ["a", "b", "c"];
copyArr = refArr;
console.log(copyArr); // this is return the true because you compare the same addresh of refArr that will sign to copyArr
let m = refArr == copyArr; 
console.log(m);
let m1 = refArr === copyArr; 
console.log(m1);