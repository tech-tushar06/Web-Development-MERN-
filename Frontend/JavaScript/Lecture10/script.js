// let btns = document.querySelectorAll("button");
// console.dir(btn);

// btn.onclick = function () {
//     console.log("button was clicked!");
//     // alert("button was clicked!")
// }

// Add EventListners


// for (btn of btns) {
//     // btn.onclick = sayHello;
//     // btn.onclick = sayName;

//     btns.addEventListner("click",sayHello);
//     btns.addEventListner("click",sayName);
// }

// function sayHello() {
//     alert("Hello");
// }

// function sayName() {
//     alert("Tushar Sharma");
// }

// this in Event Listeners

// let btn = document.querySelector("button");
// let p = document.querySelector("p");
// let h1 = document.querySelector("h1");
// let h3 = document.querySelector("h3");

// function changeColor() {
//      console.dir(this.innerText);
//     this.style.backgroundColor = "green";
// }

// btn.addEventListener("click",changeColor);
// p.addEventListener("click",changeColor);
// h1.addEventListener("click",changeColor);
// h3.addEventListener("click",changeColor);

// let btn = document.querySelector("button");

// btn.addEventListener("click", function (event) {
//     console.log(event);  
//     console.log("button clicked!")
// })

//keyboard Events


// let inp = document.querySelector("input");

// inp.addEventListener("keydown", function (){
//     console.log("Key was Pressed");     
// })

// inp.addEventListener("keyup", function (event){
//     console.log("code = ",event.code); //ArrowUp, ArrrowDown, ArrowLeft, ArrowRight
//     if (event.code == "ArrowUp") {
//         console.log("Character Moves Forward");
//     } else if (event.code == "ArrowDown") {
//         console.log("Character Moves backward");
//     } else if (event.code == "ArrowLeft") {
//         console.log("Character Moves left");
//     } else if (event.code == "ArrowRight") {
//         console.log("Character Moves right");
//     }
// });

//form Events

let form = document.querySelector("form");

form.addEventListener("submit", function (event) {
    event.preventDefault(); 
//     console.log("Form Submitt");
//     // alert("Form Submitt");
});

// Extracting Form Data

// form.addEventListener("submit", function (event) {
//  event.preventDefault();
//  console.dir(form);

// let user = this.elements[0];//  let user = document.querySelector("#user");
// let pass = this.elements[1];//  let pass = document.querySelector("#pass");
 
//  console.log(user.value);
//  console.log(pass.value);
// });      

//More Events(Change)

// let user = document.querySelector("#user");

// user.addEventListener("change", function (){
//     console.log("input Chnaged");
//     console.log("final value =",this.value);
// });

//More Events(Change)

// let user = document.querySelector("#user");

// user.addEventListener("input", function (){
//     console.log("input Changed");
//     console.log("final value =",this.value);
// });

// let inp = document.querySelector("#text");
// let p = document.querySelector("p");

// inp.addEventListener("input",function (){
//     console.log(inp.value);
//     p.innerText = inp.value;
// });