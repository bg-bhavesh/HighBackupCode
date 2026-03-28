
let btn = document.querySelector("button");
let inp = document.querySelector("input");
let ul = document.querySelector("ul");


btn.addEventListener("click",function(){
    let li = document.createElement("li");
     li.innerText = inp.value
     ul.appendChild(li);
        inp.value = ""
        
    console.log("Task is Added Successfully : "+ li.innerText);

        //delet button added
     let delbtn = document.createElement("button");
     delbtn.innerText = "DELET"
     delbtn.classList.add("delete");
     li.appendChild(delbtn);

}) 

ul.addEventListener("click", function(e){
    if(e.target.classList.contains("delete")){
    let li = e.target.parentElement
    let valueDeleted = li.firstChild.textContent;
     console.log("Task Deleted Successfully : "+valueDeleted)
     li.remove();
    }
})