// let a = 10 ;
// console.log(a);
// let b = 12;
// console.log(b);
// let add =  a + b;
// console.log(add);  // this is Synchronous
//  // beacuse this will excutated all this one by one

// console.log("start 1 ");

// setTimeout(() => {
//     console.log("How is Your Day 2");
// }, 2000); // this wating time was go to the browser web API's

// console.log("End 3") // js will not stop it excuted its reaming task
//                         // this is called the Asynchronous

// console.log(" 1 Program Start");

// let h1 = document.querySelector("h1");

// function colorChange(color, delay, functionChangeColor) {
//     console.log(` colorChange called for ${color}`);

//     setTimeout(() => {
//         console.log(` Changing color to ${color}`);
//         h1.style.color = color;

//         if (functionChangeColor) {
//             console.log(` -> Moving to next color after ${color}`);
//             functionChangeColor();
//         }
//     }, delay);
// }

// colorChange("red", 1000, () => {
//     colorChange("blue", 1000, () => {
//         colorChange("yellow", 3000, () => {
//             colorChange("pink", 1000, () => {
//                 colorChange("green", 1000, () => {
//                     h1.innerText = "this is the callHell Nesting";
//                     console.log(" All Done!");
//                 });
//             });
//         });
//     });
// });

// console.log(" 2 Program End (sync code finished)");

// optimise with the promise channing

// let h1 = document.querySelector("h1");

// function colorChange(color,delay){
//  let promise = new Promise((resolve,reject)=>{
//       setTimeout(() => {
//         h1.style.color = color;
//         resolve("Successfully : change " + color)
//     },delay);
//   })
//     console.log(promise);
//     return promise
// }

// colorChange("red",2000)
// .then((result)=>{
//     console.log("red color Was Updated");
//     console.log(result);
//     return colorChange("blue",2000);
// })
// .then((result)=>{
//     console.log("blue color was Updated");
//     console.log(result);
//     return colorChange("green",2000);
// })
// .then((result)=>{
//     console.log("green color was Updated");
//     console.log(result);
//     return colorChange("yellow",2000);
// })
// .then((result)=>{
//     console.log("yelow color was Updated");
//     console.log(result);
//      return colorChange("pink",2000);
// })
// .then((result)=>{
//     console.log("pink color was Updated");
//     console.log(result);
//     return colorChange("purple",2000);
// })
// .then((result)=>{
//     console.log("purple color was Updated");
//     console.log(result);
// })
// .catch(()=>{
//     console.log("Faild To Updated");
// })

// optimising the promish channing with await and async fuction
let H1 = document.getElementById("h1");

function maxOptimise(color, delay) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      let num = Math.floor(Math.random() * 7); // to handle the rejection
      // console.log(num);
      // if(num > 3){
      //     reject("promise rejected") // with the try-catch
      // }

      H1.style.color = color;
      console.log(`color changed to ${color}!`);
      resolve("color change");
    }, delay);
  });
}

async function demo() {
  try {
    await maxOptimise("red", 2000);
    await maxOptimise("blue", 2000);
    await maxOptimise("green", 2000);
    await maxOptimise("yellow", 2000);
    await maxOptimise("pink", 2000);
    await maxOptimise("purple", 2000);
  } catch (error) {
    console.log("error caught" + error);
  }

  let a = 2;
  let b = 2;
  let sum = a + b;
  console.log(`a = ${a}`);
  console.log(`b = ${b}`);
  console.log(`sum of ${a} + ${b} = ` + sum);
}

demo();
