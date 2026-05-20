// // let btn = document.querySelector("button");

// // btn.addEventListener("click", async ()=>{
// //     let fact = await getFacts();
// //     let p = document.querySelector("#result");
// //     p.innerText = fact;
// // });

// // let url = "https://catfact.ninja/fact";

// // async function getFacts() {
// //     try{
// //         let res = await axios.get(url);
// //         return res.data.fact;
// //     } catch (e){
// //         console.log("error-",e);
// //         return "No fact found";
// //     }
// // }

// // dog

// // let btn = document.querySelector("button");

// // btn.addEventListener("click", async ()=>{
// //     let link = await getImage();
// //     let img = document.querySelector("#result");
// //     img.setAttribute("src", link);
// // });

// // let url2 = "https://dog.ceo/api/breeds/image/random";

// // async function getImage() {
// //     try{
// //         let res = await axios.get(url2);
// //         return res.data.message;
// //     } catch (e){
// //         console.log("error-",e);
// //         return "No fact found";
// //     }
// // }

// // async function getFacts() {
// //   try {
// //     let res = await fetch(url);
// //     let data = await res.json();
// //     console.log(data.fact);
// //   } catch (err) {
// //     console.log("error -", err);
// //   }
// // }

// // getFacts();

// // passing headers

// // let url = "https://icanhazdadjoke.com/";

// // async function grtJokes() {
// //     try{
// //         const config = { headers: {Accept : "application/json"}};
// //         let res = await axios.get(url,config);
// //         console.log(res.data);
// //     } catch (err) {
// //         console.log(err);
// //     }
// // }

// // Update Query Strings

// let url = "https://universities.hipolabs.com/search?country=";
// let btn = document.querySelector("button");
// let resultList = document.querySelector("#result");

// btn.addEventListener("click", async () => {
//     let country = document.querySelector("input").value.trim();

//     if (!country) {
//         showMessage("Please enter a country name.");
//         return;
//     }

//     let colleges = await getColleges(country);
//     show(colleges);
// });

// async function getColleges(country) {
//     try {
//         let res = await axios.get(url + encodeURIComponent(country));
//         return res.data;
//     } catch (err) {
//         console.log("error:", err);
//         return [];
//     }
// }

// function show(colleges) {
//     resultList.innerHTML = "";

//     if (!colleges.length) {
//         showMessage("No colleges found.");
//         return;
//     }

//     for (let college of colleges) {
//         let listItem = document.createElement("li");
//         listItem.innerText = college.name;
//         resultList.appendChild(listItem);
//     }
// }

// function showMessage(message) {
//     resultList.innerHTML = "";
//     let listItem = document.createElement("li");
//     listItem.innerText = message;
//     resultList.appendChild(listItem);
// }

// var str1 = new String("This is beaytiful string" );

// var index = str1.localeCompare("utiful string");
// console.log("Result :" + index);

// var arr = [10,1,2,3].shift()
// console.log("Shifted value is:" +arr)

