// getElementById property 1

// let image = document.getElementById("mainImg");
// console.dir(image.src = "assets/creation_1.png"); // like that you can acces the image by ID selector's
// console.dir(image);

// getElementsByClassName property 2

// let AllImages = document.getElementsByClassName("oldImg")
// console.dir(AllImages)
// for (let i = 0; i < AllImages.length; i++) {
//     AllImages[i].src = "assets/spiderman_img.png";
//     console.log(`The Image of  ${i}  id is Changed`)
//     console.dir(AllImages[i].src)
// };


// let pragraph = document.getElementsByTagName("p");
// console.dir(pragraph);
// console.dir(pragraph[1])
// console.dir(pragraph[0].innerText = "adcd")



// short-Hand's 

// use the queryselector's 


// console.dir(document.querySelector('p')) ;      // Selects first p element

// console.dir(document.querySelector('#myId'));  // Selects first element with id = myId

// console.dir(document.querySelector('.myClass'));  // Selects first element with class = myClass

// console.dir(document.querySelector("div a")); // Selects first ancar element

// console.dir(document.querySelectorAll("div a")); // Select all the Ancor element's inside the div element's

// console.dir(document.querySelectorAll("p")); // this will Select All the p elemt's



// DOM Manupluction


// example1
// let heading = document.querySelector("h1");
// console.dir(heading);
// console.dir(heading.innerHTML = `<u>${heading.innerHTML}</u>`)



// Example 2

// let para = document.querySelector("p");
// console.dir(para);
// console.log(para.innerText);
// // console.dir(para.innerHTML = "hii this is the <b>Bhavesh</b> How are you");

// console.log(para.innerText =  "this is tanish");



// set-Attributes and Get-Attributer

let img = document.querySelector("img");
// console.log(img);
// console.dir(img);
// console.log(img.getAttribute(`id`));

// console.dir(img.setAttribute(`id`, `imagess`)); // now the image id is point to id = "imagesss" 

// console.dir(img.getAttribute(`src`)); // we set the image src attributer

// console.dir(img.setAttribute(`src`, `assets/creation_3.jpeg`)) // you can change any attribute's


// Style-Attribute's with the object-style........


// let h1 = document.querySelector("h1");
// console.dir(h1);
// console.dir(h1.style.color = "red");


// change the ancore Tage color --  Manuplution of style  Arrtibute //

let links = document.querySelectorAll(".box .boxLink");
console.dir(links);

// for(let links of ancar){
//     console.dir(links.style.color = "brown") // this color is change in the inline-style not in the css
        // console.log("Color Updated");
// }

// for (let i=0; i<links.length;i++){
//     links[i].style.color = "brown";
//     console.log("Color Updated")  // this color is change in the inline-style not in the css
// }




// Style-Attribute's with the ClassList........

//Add
let heading1 =  document.querySelector("h1");
console.dir(heading1);
console.dir(heading1.classList); // no class is sign to h1 tag

console.dir(heading1.classList.add("head1"));
console.dir(heading1.classList); // in this head class is asign to the h1 tag

console.dir(heading1.classList.add("head2"));
console.dir(heading1.classList); // now 2 class is asign to the h1 tag


// Remove
console.dir(heading1.classList.remove(`head2`)); 
console.dir(heading1.classList);   // this will remove the head2 class


// Expriment I give the underline-property to h1 tag in advance with class name is = .underline
// so if I asign the same class to h1 tag it will the inhearit same class property that i give in the adavance class...

//Add
console.dir(heading1.classList.add("underline")) // this is work
console.dir(heading1.classList);//




// contain

// check if class name exist or not 
//  if exist print True , 
// if not print False, 
console.dir(heading1.classList.contains("head1")); 
console.dir(heading1.classList) // true


console.dir(heading1.classList.contains("head2")); 
console.dir(heading1.classList) // false because you removed the head2 class 

console.dir(heading1.classList.contains("underline")); 
console.dir(heading1.classList) // true





// toggle property

// work like switch
// if class in not their he Add the class and print true..
// if  class id their he remove the class and print False..
console.dir(heading1.classList.toggle("head2")); // Added head2 class
console.dir(heading1.classList); // ture 

console.dir(heading1.classList.toggle("head1")); //Removed the Existing class
console.dir(heading1.classList); // False




// Navigation -Property's

// Example 1...

let h1 = document.querySelector("h1");
console.dir(h1);

console.dir(h1.parentElement); // body
console.dir(h1.children); // no childere
console.dir(h1.childElementCount) // 0
console.dir(h1.nextElementSibling) // img tag 
console.dir(h1.previousElementSibling); // null

// Don't Know...
console.dir(h1.nextSibling)  // text ??
console.dir(h1.previousSibling) //Text ??



//  Example 2...

let div = document.querySelector(".box");
console.dir(div);

console.dir(div.parentElement);  //body tag

console.dir(div.childElementCount); // 2
console.dir(div.children); // 0:h4 , 1:ul

console.dir(div.childNodes); // with sapce also count's  "/n = text"


// this will select the last ancor tag
let box4 = document.querySelectorAll(".boxLink")[3]
console.dir(box4);
console.dir(box4.style.color = "red");