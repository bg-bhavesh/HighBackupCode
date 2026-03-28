// let btn = document.querySelector("button");

// btn.addEventListener("click", function(event) {
//     console.log(event);
//     console.log("button clicked");
// });

// let inp = document.querySelector("input");
// console.dir(inp);

// inp.addEventListener("keydown",function(event){  // defualt Event parameter in every addEventListener callback fucntion;
//     // console.log("key : "+event.key)
//     // console.log("Code : "+event.code)

//     if (event.code == "ArrowUp") {
//         console.log("move to up")
//     } else if(event.code == "ArrowDown") {
//         console.log("move to Down")
//     } else if(event.code == "ArrowLeft"){
//         console.log("move to Left")
//     } else if(event.code == "ArrowRight"){
//         console.log("move to Right");
//     }else{
//         console.log("Press worng Key")
//     }
// })



// form event's
 
let form = document.querySelector("form");
// console.dir(form);

form.addEventListener("submit", function(e){
    e.preventDefault();
    console.log(e);
    
   console.log(e.target[0].value);  //1st way 
    console.log(e.target[1].value); // 1st way

    // alert("hello")
    // console.log("form is Submited")

    let user = this.elements[0];  //2nd way
    let pass = this.elements[1];  //2nd way

        console.log(user.value);
        console.log(pass.value);

        // console.dir(form);
})

