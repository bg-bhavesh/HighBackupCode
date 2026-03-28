// async function

async function greed() {
  // throw "knowingly throw error"
  return "helllo !";
  // console.log(n)
}

function greet() {
  return new Promise((resolve, reject) => {
    resolve("helloreolve");
  });
}

greed()
  .then((result) => {
    console.log("aayush");
    console.log(result);
    fun();
    async function fun() {
      const data = await greet();
      console.log(data);
    }

    console.log("async function work");
  })
  .catch((error) => {
    console.log(error);
    console.log("404 not found");
  });

console.log("--------------------------------");
// await functin

function randomNumber() {
  console.log("this is the call");
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      let num = Math.floor(Math.random() * 10) + 1;
      console.log(num);
      resolve();
    }, 2000);
  });
}

async function demo() {
  try {
    await randomNumber();
    await randomNumber();
    await randomNumber();
    await randomNumber();
  } catch (err) {
    console.error(err);
  }
}

demo();
