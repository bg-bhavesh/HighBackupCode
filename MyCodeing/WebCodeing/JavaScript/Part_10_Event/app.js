// let btn = document.querySelector(".btn");
// console.dir(btn);

// btn.onclick = function(){
//     alert("Hii You clicked ME");
// }


// btn.onclick = click;

// Now we have to select all the button's

// let btns = document.querySelectorAll("button");
 
// function click(){
//     alert("Hello");
// }

// function hbts(){
// console.log("You Hover Me")
// }

// for (let allbtn of btns) {
//     allbtn.onclick = click;
//     allbtn.onmouseenter = hbts;
// }


 // this onclick draw back

 let button = document.querySelectorAll("button");

 console.dir(button);

 function Alert1(){
    alert("alert1");
 }

 function Alert2(){
    alert("alert2");
 }

 // give's only one task
// for (let Btns of button) {
//     Btns.onclick = Alert1;
//     Btns.onclick = Alert2;
// }

// work withs multiples task's

// for (let Btns of button) {
//     Btns.addEventListener("click", Alert1)
//     Btns.addEventListener("click", Alert2)
// }


let BUTTON = document.getElementById("BUTTON");
BUTTON.addEventListener("click",function(){
    let h3 = document.querySelector("h3");
    let colors = getrandomColor();

    h3.innerText = colors;
    h3.style.color = colors;
    console.log(colors);

    let div = document.querySelector("div");
    div.style.backgroundColor = colors;

});


function getrandomColor(){
    let red = Math.floor(255+Math.random()* 255-255);
    let green = Math.floor(255+Math.random()* 255-255);
    let blue = Math.floor(255+Math.random()* 255-255);

    let color = `rgb(${red},${green},${blue})`
    return color;
}