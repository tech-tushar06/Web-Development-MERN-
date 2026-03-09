// BreakPoints

// function one() {
//     return 1;
// }

// function two() {
//     return one() + one();
// }

// function three() {
//     let ans = two() + one();
//     console.log(ans);
// }

// three();

// Js is Single Threaded

// let a = 25;
// console.log(a);
// let b = 10;
// console.log(b);
// console.log(a + b);

// setTimeout(function () {
//     console.log("apna college");
// }, 2000);

// setTimeout(function () {
//     console.log("Hello world");
// }, 2000);

// console.log("hello...");

// let h1 = document.querySelector("h1");

// function changeColor(color,delay,nextColorChange) {
//     setTimeout(() => {
//         h1.style.color = color;
//         if(nextColorChange) nextColorChange();
//     }, delay);
// }

// changeColor("red", 1000, () => {
//     changeColor("orange", 1000,() => {
//         changeColor("green", 1000, () => {
//             changeColor("blue", 1000);
//         });
//     });
// });
// changeColor("orange", 2000);
// changeColor("green", 3000);
// changeColor("blue", 4000);

// setTimeout(() => {
//     h1.style.color = "red";
// }, 1000);

// setTimeout(() => {
//     h1.style.color = "orange";
// }, 2000);

// setTimeout(() => {
//     h1.style.color = "green";
// }, 3000);

// setTimeout(() => {
//     h1.style.color = "blue";
// }, 4000);

// function savetoDb(data, success, failure) {
//     let internetSpeed = Math.floor(Math.random() *10) +1;
//     if (internetSpeed >4) {
//         success();
//     } else {
//         failure();
//     }
// }

// savetoDb("Tushar Sharma",
//     () => {
//         console.log(" Success: Your data was saved");
//         savetoDb(
//             "Hello World", () => {
//                 console.log("Success2: data2 saved");
//             }, () => {
//                 console.lopg("failure2 : Weak connection");
//             }
//         )
//     },
//     () => {
//         console.log(" Failure: Your data was saved");
//     }
// );

function savetoDb(data) {
  return new Promise((resolve, reject) => {
    let internetSpeed = Math.floor(Math.random() * 10) + 1;
    if (internetSpeed > 4) {
      resolve("success : data was saved");
    } else {
      reject("Failure : weak connection");
    }
  });
}

savetoDb("apna college")
  .then(() => {
    console.log("Promise resolved");
    console.log(request);
  })
  .catch(() => {
    console.log("promise rejected");
    console.log(request);
  });
