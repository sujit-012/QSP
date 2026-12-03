//! Local Storage is a browser storage ans its capacity is 5 to 10 mb based on a browser
//! Data will be stored int he form of key and value pair

// //? storing data in localStorage
// localStorage.setItem("name", "Pappu");
// localStorage.setItem("ID", 1);
// localStorage.setItem("Mobile", 9876543321);

// //? Reading the data from local storage
// let x = localStorage.getItem("name");
// console.log(x);

// //? Update data from localStorage
// localStorage.setItem("ID", 2);

// //? delete a data from locaStorage
// // localStorage.removeItem("Mobile");
// localStorage.clear();

// let user = {
//   email: "abc@gmail",
//   mobile: 8411087916,
//   pass: "sujit",
// };

// localStorage.setItem("user", user);

// let arr = [10, 20, 30];
// localStorage.setItem("list", arr);

// let x = localStorage.getItem("user");
// let y = localStorage.getItem("list");
// console.log(x);
// console.log(y);

// localStorage.clear();

// let user = {
//   email: "abc@gmail",
//   mobile: 8411087916,
//   pass: "sujit",
// };

// let x = JSON.stringify(user);
// console.log(user);
// console.log(x);

// localStorage.setItem("User", x);

// let y = localStorage.getItem("User");
// console.log(y);

// let z = JSON.parse(y);
// console.log(z);
// console.log(z.email);
// console.log(z.mobile);
// console.log(z.pass);

// let animal = {
//   name: "Cat",
//   age: undefined,
//   color: "White",
//   breed: null,
//   sleep() {
//     console.log("Cat is sleeping");
//   },
// };

// let x = JSON.stringify(animal);
// console.log(x);
// // localStorage.clear();
// localStorage.setItem("animal", x);
// let y = JSON.parse(localStorage.getItem("animal"));
// console.log(y);

let sim = {
  name: "jio",
  type: ["4G", "5G"],
};

//!Shallow Copy
// let obj = Object.assign({}, sim);
// obj.type.push("6G");
// console.log(obj);
// console.log(sim);

//!Deep copy
let x = JSON.stringify(sim);
let y = JSON.parse(x);
y.type.push("6G");
console.log(sim);
console.log(y);
