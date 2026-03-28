let url = "https://catfact.ninja/fact";

let btn = document.querySelector("button");
btn.addEventListener("click", async () => {
  let output = await facts();
  let p = document.querySelector("p");
  p.innerText = output;
});

async function facts() {
  try {
    let res = await axios.get(url);
    return res.data.fact;
  } catch (err) {
    console.log("ERROR : ", err);
    return "Page Not Found!";
  }
}

// sanding headers with the API's

let urlHeader = "https://icanhazdadjoke.com/";

async function header() {
  let config = { headers: { Accept: "application/json" } };
  let res = await axios.get(urlHeader, config);
  console.log(res.data.joke);
}
header();
