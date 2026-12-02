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

let user = {
  email: "abc@gmail",
  mobile: 8411087916,
  pass: "sujit",
};

localStorage.setItem("user", user);

let arr = [10, 20, 30];
localStorage.setItem("list", arr);

let x = localStorage.getItem("user");
let y = localStorage.getItem("list");
console.log(x);
console.log(y);
