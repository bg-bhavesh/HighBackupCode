const student = {
    name : "Tanish",
    Marks : 86,
    check : this, // this is globle object , window object 
    getName : function(){
        console.log(this);
        console.log(this.name); // student-Scope  // so this function .this become (who call this function, student call this function)
    },

    getMarks : () => {  // windows-scope  // this arrow function .this become the prarent .this (mains who call this function that .this become his .this)
        console.log(this);
        return this.Marks;
    },

    getInfo1 : function() {
        setTimeout(() => {    
            console.log(this.name); // student scope    // output will be the Tanish 
        }, 2000);
    },


    getInfo2 : () => {    // window-scope because , we use the arrow function for the getInfo 
        setTimeout( () => {
            console.log(this);
        }, 6000);
    },

    getInfo3 : function() {
        console.log(this);
        setTimeout(function (){   // window-scope       // setTimeout call this function so
            console.log(this);
        },10000);
    },
};

// console.log(student);

// console.log(student.getName (this.name));
// console.log(student.getMarks());

console.log(student.getInfo1());
console.log(student.getInfo2());
console.log(student.getInfo3());




// this is an practice question 1

let cube = (n) =>{
    return n * n;
}

console.log(cube(3))




// this is an Practice Question 2

let counttt = 0;
function hello(n){
    
    for (let i = 1; i<=n; i++){
        counttt++
        let idd = setInterval(() => {
            if (counttt === 5){
                clearInterval(idd);
            }
            console.log("Hello World !");
        }, 2000);
    }
}

hello(5);




// 2nd Approch for the Question 2

let id = setInterval(() => {
        console.log("Hello World !")
}, 2000);


setTimeout(() => {
    clearInterval(id)
}, 10000);

