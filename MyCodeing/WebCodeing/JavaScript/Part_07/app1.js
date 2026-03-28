let marksCalculate = {
    name: "Pikachu",
    Phy: 43,
    maths: 42,
    English:38,
    Science:46,
        avg: function() {
        console.log(this);
        let sum = (this.Phy + this.maths + this.English + this.Science )/4
        console.log(sum);
    }
};
marksCalculate.avg();



// Try and Catch code 


console.log("pick1");
console.log("pick1");
console.log("pick1");
console.log("pick1");

try{
    console.log(a); // hear a is showing the error
} catch(e) {
    console.log("The error a is not define");
}
console.log("pick2");
console.log("pick2");
console.log("pick2");
console.log("pick2");




// this is the code of the Arrow Function 1st example

const sum = (a,b) => {
    console.log(`Sum of ${a} + ${b} = ${a+b}`);
}
sum(2,5);



// this is the code of the Arrow Function 2nd example

let cube = (n) => {
    return n*n*n;
}

let num = 2;
console.log(`This is the Cube Root of ${num} :  ${cube(num)}`);



// this is the example of the Implicite code 1

let sumWork = (a,b) => (
     a + b
);

console.log(`the sum of the Implicite Example is : ${sumWork(3,7)}`);


// this is example of the Implicite code 2

let multiWork = (x,y) => (
    x*y
);

console.log(`the Multipliction of the Implicite Example is : ${multiWork(2,7)}`);





// setTimeout  with normal Function code 1

console.log("Well-Come");
let id = setTimeout( function  (){
    console.log("Tanish-Bhavesh");
 },2000);
console.log("hii");
console.log(id);  // it's id is 2



console.log("-------------------------------------------------------------------------------------------");

// SetTimeout Function code with the Arrow Function

console.log("this is the Arrow Function ");

let id2 =setTimeout( () => {
    console.log("This code come after the 4s");
},4000);

console.log("Wait-For-code");
console.log(id2); // it's id is 3




// // set Interval with normal Function code with Function 
console.log("------------------------------------------------------------------------");


console.log("Go there");
let countt = 0;

let id3 = setInterval( function(){
    console.log("code 4s come's...." + `id is : ${id3}`);

    countt++;
    if(countt === 10){
        clearInterval(id3)
        console.log("Your Interval is Stoped at Count : " + countt);
    }
},2000);
console.log("Hii There");
console.log(id3);  // it's id is 4




// setInterval with Arrow Function 2
console.log("plzzzz wali");
 let count = 0;
let id4 = setInterval (()=> {
    console.log("Hii there wait--"+`id is : ${id4}`);
    count++;
    if (count === 6) {
        clearInterval(id4);
        console.log("Your Interval is Stoped at Count : " + count);
    }
    
}, 4000);
console.log("Thanx For Wait");
console.log(id4); // it's id is 5





