//q1
let input = document.createElement("input");
let btn =  document.createElement("button");
btn.innerText = "Click ME!";

let body = document.querySelector("body")
body.appendChild(input);
body.append(btn);


//q2
input.setAttribute(`placeholder`,`username`);
console.dir(input)

btn.setAttribute(`id`, `btn`)
console.dir(btn);


// q3
let btn1 = document.querySelector("#btn");
btn.classList.add("btnStyle");

//q4

let h1 = document.createElement("h1");
console.dir(h1);
h1.innerText = "DOM Practice"
  
h1.classList.add("h1");

body.insertAdjacentElement('afterbegin' , h1);

