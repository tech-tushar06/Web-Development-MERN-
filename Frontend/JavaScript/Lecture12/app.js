// async function greet() {
//     throw "404 page not found";
//     return "hello!";
// }

// greet()
// .then((result) => {
//     console.log("promise was resolved");
//     console.log("result was :",result);
// })
// .catch((err) => {
//     console.log("promise was rejected with err :", err);
// });

// await

// function getNum() {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             let num = Math.floor(Math.random() *10) +1;
//             console.log(num);
//             resolve();
//         },1000);
//     });
// }

// async function demo() {
//     await getNum();
//     await getNum();
//     await getNum();
// }

// let h1 = document.querySelector("h1");

// function changeColor(color, delay) {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//         let num = Math.floor(Math.random() *5)+1;
//         if(num >3) {
//             reject("promise rejected");
//         }
//       h1.style.color = color;
//       resolve("Color changed")
//     }, delay);
//   });
// }

// async function demo() {
//     try {
//     await changeColor("red",1000);
//     await changeColor("orange",1000);
//     await changeColor("green",1000);
//     await changeColor("blue",1000);
//     } catch (err) {
//         console.log("error caught");
//         console.log(err);
//     }

//     let a = 5;
//     console.log(a);
// }

// let url = "https://catfact.ninja/fact";

// fetch(url)
// .then((res) =>{
//     return res.json();
// })
// .then((data) =>{
//     console.log("data1 =",data.fact);
//     return fetch(url);
// })
// .then((res) =>{
//     return res.json();
// })
// .then((data) =>{
//     console.log("data2 =",data.fact)
// })
// .catch((err) =>{
//     console.log("ERROR-", err);
// });

// async function getFacts() {
//   try {
//     let res = await fetch(url);
//     let data = await res.json();
//     console.log(data.fact);
//   } catch (err) {
//     console.log("error -", err);
//   }
// }

// getFacts();