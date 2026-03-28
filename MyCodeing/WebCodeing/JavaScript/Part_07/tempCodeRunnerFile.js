


//   // conver the arrr into objects .....

//   let arr16 = [4,57,3,50,88,53];

//   let CopyOFArray = {...arr16};
//   console.log(CopyOFArray);

//   //same with strigs , convert into objects


//   let str3 = "Orignal";

//   let CopyOfStrings = {...str3};
//   console.log(CopyOfStrings);



//   // New  Rest concept7.....
// function print1(...args){
//     for (let i = 0; i<args.length; i++){
//         console.log("you get the : " , args[i]);
//     }
// }
// print1(1,2,3,4,5);


// // in_build argument... concept

// console.log("-----------------------------------------------------------------------")


// function box (){
//     console.log(arguments); // array like object's but not the real array
 
//       console.log(arguments[0]);   // you can acces to each elemts
//       console.log(arguments[1]);   // you can acces to each elemts
//        console.log(arguments[2]);   // you can acces to each elemts
//         console.log(arguments[3]);   // you can acces to each elemts
//       console.log(arguments[4]);   // you can acces to each elemts ,,, and soo..  on

//       console.log(`the Length of Argument's : ${arguments.length}`) // you can also cheak the length of the argument's
      
      
// }
//       box(1,2,3,4,5) // this is the argument ,, so collection of the argumenst 


//      //you can't applay the array method on this argument's

//      //arguments.push(1) like this ... it will not work

//      // so to use the array method on this use the rest concept

//      //  Example 1
//     function bottel (...args){  // this is rest consept 
//        return args.reduce((resduce , els ) => resduce+els )
//     }

//    console.log(`Used Array Method with the rest and Arguments :  ${bottel(1,2,3,4,5)}`);

