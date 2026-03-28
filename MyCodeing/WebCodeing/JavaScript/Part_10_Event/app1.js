let btn =  document.querySelector("button");
let h1 = document.querySelector("h1");
let h3 = document.querySelector("h3");
let p = document.querySelector("p");

btn.addEventListener("click", changecolor);

h1.addEventListener("click", changecolor);


h3.addEventListener("click", changecolor);


p.addEventListener("click", changecolor);


function changecolor(){
    console.log(this.innerText);
    this.style.backgroundColor = "blue"; // whatever the events is trigged by the EventListener 'this' is points that 
}
