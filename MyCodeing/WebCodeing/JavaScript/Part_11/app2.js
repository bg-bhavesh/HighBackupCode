// function saveToDB(data,success,faile){
//     let internateSpeed = Math.floor(Math.random()*10)+1;
//     if (internateSpeed > 4){
//         success();
//     } else {
//         faile();
//     }
// }
// saveToDB("password",()=>{
//     console.log("Successfully Data 1 Save");
//     saveToDB("passwrod 2",()=>{
//         console.log("Successfully Data 2 Save");
//         saveToDB("password 3",()=>{
//             console.log("Successfully Data 3 Save");
//             saveToDB("password 4",()=>{
//                 console.log("Successfully Data 4 Save");
//             },()=>{
//                 console.log("Failer 4 Not save week Connection")
//             })
//         },()=>{
//             console.log("Failer 3 Not save week Connection");
//         })
//     },()=>{
//         console.log("Failer 2 Not save week Connection");
//     })
// },()=>{
//     console.log("Failer 1 Not save week Connection");
// })

// This is the Promise Concept...... (Optimise of Callback-Hell)

// function savetoSqlPromise(data) {
//   return new Promise((resolve, faile) => {
//     let internateSpeed = Math.floor(Math.random() * 10) + 1;
//     if (internateSpeed > 4) {
//       resolve("Success : Data Add");
//     } else {
//       faile("Failed : Week Conection");
//     }
//   });
// }

// //this is the propise channing...

// savetoSqlPromise("tanish 1")
//   .then(() => {
//     console.log("Success data 1 save");
//     return savetoSqlPromise("Tanish 2");
//   })
//   .then(() => {
//     console.log("Success data 2 save");
//     return savetoSqlPromise("tanish 3");
//   })
//   .then(() => {
//     console.log("Success data 3 save");
//     return savetoSqlPromise("tanish 4");
//   })
//   .then(() => {
//     console.log("Success data 4 save");
//   })
//   .catch(() => {
//     console.log("Failed not save");
//   });

// this is the optimise code of the "promise with the async and await" saveToSqlPromise

function SaveToMongoDB(data) {
  return new Promise((resolve, faile) => {
    let internateSpeed1 = Math.floor(Math.random() * 10) + 1;
    if (internateSpeed1 > 4) {
      resolve("Success : Data Add : " + data);
    } else {
      faile("Failed : Week Conection");
    }
  });
}

async function MongoDB(data) {
  try {
    let r1 = await SaveToMongoDB("Bhavesh");
    console.log(r1);

    let r2 = await SaveToMongoDB("Tanish");
    console.log(r2);

    let r3 = await SaveToMongoDB("LUV");
    console.log(r3);

    let r4 = await SaveToMongoDB("AAYush");
    console.log(r4);
  } catch (e) {
    console.log("ERROR : ", e);
  }
}

MongoDB();
