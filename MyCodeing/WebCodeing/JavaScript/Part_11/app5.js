let url = "https://v2.jokeapi.dev/joke/Any";

fetch(url)
  .then((res) => {
    // if (!res.ok) {
    //   console.log(res.status);
    //   throw new Error("ERROR Not Found");
    // }
    // console.log(res);
    return res.json();
  })
  .then((data) => {
    // console.log(data);
    console.log(data.setup);
    return fetch(url); // new api call
  })
  .then((res) => {
    // console.log(res);
    return res.json(); // return the promise
  })
  .then((data2) => {
    // console.log(data2);
    console.log(data2.setup);
  })
  .catch((err) => {
    console.log(err);
  });

// using of the async and wait

let Newurl = "https://catfact.ninja/fact";

async function urlfetch() {
  try {
    let res = await fetch(Newurl);
    let data = await res.json();
    console.log(data.fact);

    let res1 = await fetch(Newurl);
    let data1 = await res1.json();
    console.log(data1.fact);

    let res2 = await fetch(Newurl);
    let data2 = await res2.json();
    console.log(data2.fact);
  } catch (err) {
    console.log("ERROR : ", err);
  }
}
urlfetch();

// with axios.get
let Newurl1 = "https://catfact.ninja/fact";

async function urlfetch1() {
  try {
    let Res = await axios.get(Newurl1);
    co;

    let Res1 = await axios.get(Newurl1);
    console.log(Res1.data.fact);

    let Res2 = await axios.get(Newurl1);
    console.log(Res2.data.fact);
  } catch (err) {
    console.log("ERROR : ", err);
  }
}
urlfetch1();
