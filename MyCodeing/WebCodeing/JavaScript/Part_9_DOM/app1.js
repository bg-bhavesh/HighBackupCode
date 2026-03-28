let p = document.createElement("p")
console.dir(p);
p.innerText = "Hey I'm red!";
console.dir(p);
console.log(p);

let body = document.querySelector("body"); // object to append
console.dir(body);
console.log(body);

console.dir(p.classList.add("red"));

body.appendChild(p);


// Example 2
let h3 = document.createElement("h3");
console.dir(h3);
console.log(h3);

h3.innerHTML = "I'm blue h3";
h3.classList.add("blue");
console.dir(h3);

body.appendChild(h3);



//Example 3

let div = document.createElement("div");
let h1 = document.createElement("h1");
let p1 = document.createElement("p");

console.dir(div);
console.dir(h1);

h1.innerText = "I'm in div";
p1.innerText =  "ME TOO!"
div.classList.add("DIV");

console.dir(div);
console.dir(h1);

console.dir(div.appendChild(h1));
console.dir(div.appendChild(p1));

 
body.appendChild(div);


let btn = document.createElement("button");
btn.innerHTML = "Click Me!";
btn.style.color = "red";

// div.insertAdjacentElement(`beforebegin` ,btn); // befor starting top of div
// div.insertAdjacentElement(`afterbegin`,btn);  //as first clild

// div.insertAdjacentElement(`beforeend`, btn);  // as last child
// div.insertAdjacentElement('afterend',btn);  // after end bottom of div