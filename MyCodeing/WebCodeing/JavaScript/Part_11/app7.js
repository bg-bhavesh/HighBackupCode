let url = "http://universities.hipolabs.com/search?name=";

let btn = document.querySelector("button");
btn.addEventListener("click", () => {
  let inp = document.getElementById("input");
  let userInput = inp.value.trim();

  if (!userInput) {
    alert("Please Enter the value");
    return;
  }
  findCollages(userInput);
});

async function findCollages(userInput) {
  try {
    let res = await axios.get(url + userInput);
    let data = res.data;
    // console.log(data);
    let ul = document.querySelector("ul");
    ul.innerText = "";
    for (let els of data) {
      console.log(els.name);
      let li = document.createElement("li");
      li.innerText = els.name;
      ul.appendChild(li);
    }
  } catch (err) {
    console.log("ERROR : ", err);
    return [];
  }
}

findCollages();
