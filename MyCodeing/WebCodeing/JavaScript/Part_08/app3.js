

let arr = [1,2,3,4,5,];  // this is the main array 


// this is with the normal function
let print = function (value){  // your chooise of the name in the parameter
    console.log(value)
}

arr.forEach(print)


console.log("------------------------------");

// this is with the Arrow Function
let A = (value)=>{    // your chooise of the name in the parameter
    console.log(value);
}
    arr.forEach(A)

console.log("------------------------------");


// direct mathod with the normal function
arr.forEach( function (el){
    console.log(el);
});
console.log("------------------------------");



// direct mathod with the arrow function

arr.forEach((els)=>{
    console.log(els);
})

console.log("------------- with the Normal Loops---------------");

for (let el of arr){   // use the for in to print the index'd
    console.log(el);   // use the for of to print the valuse of the arary elements
}


// this is the array object's wiht the for each 

let arr1 = [
    {
        name : "Tanish",
        marks : 89,
    },

    {
        name : "Prinshu",
        marks : 98,
    }, 

    {
        name : "aman",
        marks : 78,
    },
];

arr1.forEach( function (els){
    console.log(els);
    console.log(els.name + " : " + els.marks);
})

/// forEach is end.......




// New map Method  that return the value  as e new Array but does not change the orignal array
                      
            //   Map Method
            // example 1 

let pokemon = [
    {
        name : "Pikachu",
        power : 9,
    },
     {
        name : "Charizord",
        power : 10,
     }, 

     {
        name : "MewTwo",
        power : 7,
     }]


  let double2 =  pokemon.map((els) => {  // with the direct mathod
        return els.power*2;
     },);
console.log(double2);



let double = function (els){
    return els.power*2
}
 console.log(pokemon.map(double));
 

       // Example 2

 let arr3 = [1,2,3,4,5,];

  let mult = arr3.map(function (els){
    return els*2;
 },);

 console.log(`The Output : `+ mult);
 

 //  Map mathod End..........




 // filter mathod

 // Example 1

 let arr4 = [2,3,4,5,6,7,8,9,10,20,38,40];

 let check26 = arr4.filter( function(filt) {
      return filt % 2 == 0;  // even-> true ,, odd -> fales  
})
console.log(check26);


//Example 2

let arr5 = [23,45,234,7,4,24,5,65,43]; // odd -> true ,, even -> Flase

  let check27 = arr5.filter((els) => {
    return els % 2 != 0;
 })

 console.log(check27);
 

 //Example 3

 let arr6 = [3,4,5,63,5,-1,-5,-8,32.6, -4.6];

 let check28 = function(els){
    return (els <= 5); 
 }

console.log( arr6.filter(check28));



// filter Method is End.....


// Every Mathod   And operator ,  * 

let arr7 = [2,3,4,6,34,5,3,3,];

 let b = arr7.every(function (els){
    return els > 0 // if all array elements are true for this condion , output is true other false
})

console.log(b); // true



let arr8 = [2,3,4,6,34,5,3,3,];

 let c = arr8.every(function (els){
    return els % 2 == 0 // if all array elements are true for this condion , output is true other false
});

console.log(c); // false , because the 3,,5,,3,3, is not divide with the 2 so false


// Every Method is end......


// sum Mthod

let arr9 = [2,3,4,5,6,7];

let d = arr9.some( (els)=> {
 return els >= 6;
})

console.log(d); 

// sum Method is end ...



// reduce Mehod....
// Example 1


let arr10 = [34,66,21,15,6];

let aa = arr10.reduce(function(accumulator,elements){
    return accumulator + elements;
},0);
console.log(aa);


// Example 2

let arr11 = [3,34,53,34,3,45];

let aaa = arr11.reduce((accumulator,elements)=>{
    return accumulator + elements;
},0);
console.log(aaa);



// Example 3

let arr12 = [2,34,5,6,567,5,76,43,4];

let result = arr12.reduce(( max, elements) => {
    if (elements > max){
        return elements;
    }else {
        return max;
    }
},0)

console.log("the MAX Number is : "+ result);


let arr13 = [2,34,5,6,567,5,76,43,4,1];

let result1 = arr13.reduce(( min, elements) => {
    if (min > elements){
        return elements;
    }else {
        return min;
    }
},)

console.log("the MIN Number is : "+ result1);



// End  reduce Mehod....



// spread method started
let arr14 = [1,2,35,43,5,56,74,64,100,200,300];
console.log(...arr14);

// Another Example
let min1 = Math.min(...arr14);
console.log(` The Minmun of this array is ${min1}`)

// spread Method with the sting's

let str = "Bhavesh";

console.log("This is with the normal Strings  : "+str);
console.log("This is with the Spread  : ",...str); // this spread Method work and print with Indivisual elments of strings as wells as the array

// spread Method with the array String's

let str1 = ["control"];
console.log(...str1) // this will not work's  why cheak the note's

let str2 = [..."control"];
console.log(str2)  // this is works Correctly


// add two array with the spread Method  // or conscep of the array literals
let even = [2,4,6,8,10];
let odd = [1,3,5,7,9];
 console.log(...even , ...odd);


 let arr15 = [3,43,435,2,20,6,60];
  let newArray = arr15;
  console.log(...newArray);




  // spread With the Object Literals 

  const data = {
    name : "Tanish",
    Gmail : "tanish@gmial.com",
    password : "Tg@20"
  }

  const CopyData = {...data , id: 1,  Country: "Indian"};
  console.log(CopyData); // this is the copyed data of the orignal Object 



  // conver the arrr into objects .....

  let arr16 = [4,57,3,50,88,53];

  let CopyOFArray = {...arr16};
  console.log(CopyOFArray);

  //same with strigs , convert into objects


  let str3 = "Orignal";

  let CopyOfStrings = {...str3};
  console.log(CopyOfStrings);



  // New  Rest concept7.....
function print1(...args){
    for (let i = 0; i<args.length; i++){
        console.log("you get the : " , args[i]);
    }
}
print1(1,2,3,4,5);


// in_build argument... concept

console.log("-----------------------------------------------------------------------")


function box (){
    console.log(arguments); // array like object's but not the real array
 
      console.log(arguments[0]);   // you can acces to each elemts
      console.log(arguments[1]);   // you can acces to each elemts
       console.log(arguments[2]);   // you can acces to each elemts
        console.log(arguments[3]);   // you can acces to each elemts
      console.log(arguments[4]);   // you can acces to each elemts ,,, and soo..  on

      console.log(`the Length of Argument's : ${arguments.length}`) // you can also cheak the length of the argument's
      
      
}
      box(1,2,3,4,5) // this is the argument ,, so collection of the argumenst 


     //you can't applay the array method on this argument's

     //arguments.push(1) like this ... it will not work

     // so to use the array method on this use the rest concept

     //  Example 1
    function bottel (...args){  // this is rest consept 
       return args.reduce((resduce , els ) => resduce+els )
    }

   console.log(`Used Array Method with the rest and Arguments :  ${bottel(1,2,3,4,5)}`);

    //Example 2 
    function bottel1 (massage, ...args){  // this is rest consept 
        console.log(massage);
       return args.reduce((resduce , els ) => resduce+els )
    }

    console.log(bottel1("Hello",1,2,3,4,5));




    // New Destustring Concept

    let names = ["pikachu", "charizod", "balbashor","jigalipup" ," mew-two", "charmander"];

    // let first = names[0];
    // let secound = names[1];
    // let third = names[2];  // like that you also can stord the data or valuse's

    // console.log("1st", first,", " + "2nd", secound,", "+ "3rd", third);


    let [first, secound, third] = names;
    console.log(first, secound, third);

    // but we get all the reming's values 
    
    // with rest concept + Destustring concept 

    let [firstT, secoundD, thirdD, ...other] = names // this other storderd all the remaings values of the array
      console.log(firstT, secoundD, thirdD, other);


      console.log("----------------------------------------------------------------")
      
      // Destructuring with the object literls

      const student = {
            YourName: "karan",
            class: 9,
            age: 14,
            subjects: ["hindi", "english", "math", "science", "social studies"],
            username: "karan123",
            password: 1234,
            city: "indore"
        };

        const { YourName, age} = student;
        console.log(YourName,",",age);
        
        // surching with the varible's 
        const { username: user, password: secret , city: location = "mumbai"  } = student;
        console.log(user, ",",secret ,",",location );