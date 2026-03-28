function firstfunction(){
    console.log("hii this is my frist function");
}

firstfunction();

/// print 1 to 5 
function print1to10(){
    for(let i=1; i<=10; i++){
        console.log(i);
    }
}
print1to10();




// function with some perameter
console.log("this is the function with perameter------------");

function sumofNum(a,b){
    let ans = a + b;
    console.log(ans);   
}
sumofNum(2,5);




console.log("checking if adult or not-----------------------------------");
//checking if adult or not 

function isAdult(age) {
    if(age >= 18){
        console.log("true");
    }else{
        console.log("False");
    }
}
isAdult(28); // [output is "True"]
isAdult(13); //[output is "False"]





console.log("with the return keword Avrage-----------------");
/// this is the function with return keyword

function avrage (a,b,c){
    let sum =  (a+b+c)/3
     return sum;
}

let ans1 = avrage(3,4,5);
console.log(ans1);




console.log("new way to get avrage------------------");
// new way to right the avrager as well as the sum 

function newWayAvra(a,b) {
    return a + b;
}
console.log(newWayAvra(newWayAvra(3,3),3) /3);





console.log("concat of the all the array string");
// concat of the string of an array 


let arrr = ["this", "is", "bhavesh"];
function concat(arrr) {
    let result = "" ;
    for ( let index of arrr){    /// {this for of loops gives use the value not the index} 
        result += index;
    }
    return result;
}
let ans4 = concat(arrr);
console.log(ans4);
 