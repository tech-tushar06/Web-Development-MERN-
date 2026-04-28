// const express = require("express");
// const app = express();

// // console.dir(app);

// let port = 3000;

// app.listen(port, () => {
//     console.log(`app listening on port ${port}`);
// });
//         // request send 
// // app.use((req,res) =>{
// //     console.log("Request Recieved");

// //         // response Send 

// //     res.send({
// //         firstname: "Tushar",
// //         lasttname: "Sharma"
// //     });
// // });

//         // when req send from get


//  app.get("/", (req, res) => {
//     res.send("You contacted root path");
//  });       

// //   app.get("/apple", (req, res) => {
// //     res.send("You contacted apple path");
// //  });

// //   app.get("/orange",(req, res) => {
// //     res.send("You contacted orange path");
// //  });

// //  app.get("*", (req,res) =>{
// //     res.send("this path does not exist");
// //  });

//         // Path Parameters
      
        
// //  app.get("/:username/:id", (req, res)=> {
// //     let {username,id} = req.params;
// //     let htmlres = `<h1>This accounts belongs to @ ${username}!</h1>`;
// //     res.send(htmlres);
// //  });

//         // Query Strings

//  app.get("/search", (req, res) => {
//     let {q} = req.query;
//     res.send(`<h1> Search results for query: ${q} </h1>`);
//  });       