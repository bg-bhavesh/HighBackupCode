function ManMaker(name, age, pin) {
  const Man = {
    name: name,
    age: age,
    PIN: pin,
    talk() {
      console.log(`Name is ${this.name}`);
    },
  };
  return Man;
}

let p1 = ManMaker("sunial", 26, 451447);
console.log(p1);

let p2 = ManMaker("amir", 26, 451447);
console.log(p2);

// this factory have a objects ;
// for each and ever instance it create the new new Man object's
// but in this we have the working  is same in all the instance's
//then why we not creat this in one
//this solve by the constructor and new keyword

console.log("-----------------------------------------------------------");
// with constructor and new keyword

function WomanMaker(name, age, pin) {
  this.name = name;
  this.age = age;
  this.pin = pin;
}
WomanMaker.prototype.talk = function () {
  console.log(`name is ${this.name}`);
};

let w1 = new WomanMaker("shruti", 19, 451447);
console.log(w1);

let w2 = new WomanMaker("palvai", 21, 451447);
console.log(w2);

console.log("-----------------------------------------------------------");
//another method with the class and constructior & new keywords

class Names {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }
  talk() {
    console.log(`My Name is ${this.name}, Age is ${this.age}`);
  }
}

let names1 = new Names("bottle", 150);
let names2 = new Names("car", 50);

console.log("-----------------------------------------------------------");
// inhertance concept.... like inherite the property of the parent class

class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
    console.log("Hi i am Parent");
  }
  talk() {
    console.log(`hii am ${this.name}`);
  }
}

class student extends Person {
  constructor(name, age, marks) {
    super(name, age); // call transfer to the parent constructor
    this.marks = marks;
    console.log("Hii am student");
  }
}

class Teacher extends Person {
  constructor(name, age, subject) {
    super(name, age); // call transfer to the parent constructor
    this.subject = subject;
    console.log("Hi i am Teacher");
  }
}

let teacher = new Teacher("man", 23, "maths");
console.log(teacher);

console.log("-----------------------------------------------------------");
// Method Override.....

class Box {
  constructor(name, l, b) {
    this.name = name;
    this.l = l;
    this.b = b;
  }
  area() {
    let area = this.l * this.b;
    console.log(`Box area is : ${area}`);
  }
}

class Square extends Box {
  constructor(a) {
    super("square", a, a);
  }
  area() {
    // super.area(); // this is explicality calling to parent area() function
    let area = this.l * this.b;
    console.log(`Square area is : ${area}`);
  }
}

let ans = new Square(4);
ans.area();
