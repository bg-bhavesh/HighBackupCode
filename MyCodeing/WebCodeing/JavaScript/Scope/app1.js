 // function scops

 function sum (a,b){
    let sum = a + b; // this is functin scope
    console.log(sum);
 }
     sum(2,4);
 

 // block scope 

 for(let i = 1; i<= 10; i++){
    // console.log(i); // this have the block scope 
 }
//  console.log(i); // this will give as the erro because i is define outside of the block of code


 // lexical scope

 function outerFunction() {
     let x=3;
     let y=10;
    function innerfunction() {
         console.log(x);
         console.log(y);
    }
    innerfunction();
}
outerFunction();





// this is hoisting code---------------------------------------------------
 function outerFunctionHoisting() {
     innerfunctionHosting();
   
     //  let x=3;             //// we can't used the let and const  it will showing error and var showing the undefine 
    //  let y=10;
     
    function innerfunctionHosting() {
        //  console.log(x);
        //  console.log(y);
        console.log(" bhavesh this is hoisting");  
    }
}
outerFunctionHoisting();




// question of the all the scope ----------------------------------------------

let greet = "hello"; // this is the globle Scope

function changeGreet(){
    let greet = "namest" // this have the Funciton Scope
    console.log(greet);

    function innerGreet() {
        console.log(greet); // this have the lexical Scope. because this use the namest/greet of the outerfunction 
    }
    
}

console.log(greet);
changeGreet();


 

// this is the function expresion

let sum1 = function(){
    console.log("this is the funciton Expression");
}
sum1();


let avg1 = function(a,b,c){
    return a + b;
}
console.log("the avrage of Number is " +avg1(avg1(3,3),3)/3);



//  higher-order function code.............first code 
function multiSum(sum2,n) {
    for(let i=1;i<=n; i++){
        sum2();
    }
    
}
let sum2 = function(){
    let a = 10;
    let b = 10;
  let Tsum = a + b;
  console.log(Tsum);
}

multiSum(sum2,10)


// higher-order function............secound code 

function multiHello(action,n) {
    for ( let i=1;i<=n; i++){
        action();
    }
}


// let Print_hello = function(){
//     console.log("hello World !");
// }

function Print_hello() {
    console.log("hello World !");
}


multiHello(Print_hello,10);








// this is the method concept.................................
 const  calculator = {

    add: function(a,b){
        return a+b;
    },

    sub: function(a,b){
        return a-b;
    },

    mult: function(a,b){
        return a*b;
    }

 };
 
    for ( key in calculator){
        console.log(calculator[key](10,5));
        
    }


    //  let M_c1 = calculator.add(2,4);
    //  console.log("the Addition is : "+M_c1)
    
    //  let M_c2 = calculator.sub(2,4);
    //  console.log("The Subraction is : "+M_c2);
    
    //  let M_c3 = calculator.mult(2,4);
    //  console.log("The Multiplay is : "+M_c3);



 // this is secound example of function Mathod
 let friends = {
    luv() {
     console.log("Hii it's me Luv hear");
    },

    man() {
        console.log("Hii it's Man hear")
    },

    tanish() {
        console.log("Hii it's tanish hear")
    },

    aayush() {
        console.log("Hii it's aayush hear")
    },

    bhavesh() {
        console.log("Hii it's bhavesh hear")
    }
 };

 for (key in friends) {
     (friends[key]());
}

