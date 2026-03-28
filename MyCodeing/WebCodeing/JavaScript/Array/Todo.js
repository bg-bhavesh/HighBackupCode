let todo = [];
 let req = prompt(`Enter Your Chooise "add", "list", "delete", "quit"`);

 while (true) {
    if(req == "quit"){
        console.log("Your are now quit")
        break;
    }  
 if (req == "list"){
      console.log("-----------------")
        for(let i = 0; i <= todo.length-1; i++){
            console.log(i, todo[i]);
        }
        console.log("-----------------")
    }

    else if (req == "add") {
       let value = prompt("add to list")
       todo.push(value);
       console.log("task added");
    }
       else if(req == "delete"){
       let index = prompt("which index you want to delet ")
       todo.splice(index,1);
       console.log("Index is deleted ");
    }
    let and = req = prompt(`Enter Your Chooise "add", "list", "delete", "quit"`);
}

