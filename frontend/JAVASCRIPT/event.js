// // let btn = document.getElementById("btn");
// let box = document.getElementById("box");
// console.log(box);

// // btn.addEventListener("dblclick", () => {
// //   console.log("Hello Webtech");
// // });

// box.addEventListener("mouseover", (e) => {
//   //   console.log("clicked on div");
//   //   console.log(e);
//   box.style.backgroundColor = `rgb(${x()}, ${x()}, ${x()})`;
// });

// // let display = () => {
// //   console.log("Hello WebTech");
// // };

// let x = () => {
//   return Math.floor(Math.random() * 255);
// };

// // let y = document.getElementById("input");

// // y.addEventListener("change", (e) => {
// //   console.log(e);
// //   console.log(e.target.value);
// // });

// let user = document.getElementById("username");
// let pass = document.getElementById("password");
// let btn = document.getElementById("submitBtn");

// btn.addEventListener("click", (e) => {
//   e.preventDefault();
//   //   console.log(e);
//   console.log(user.value);
//   console.log(pass.value);
// });

// //! Event Propagation
// //? 1. Capturing Phase (grandParent => parent => child)
// //? 2. Target Phase
// //? 3. bubbling Phase (child => parent => grandParent)
// let grandParent = document.getElementById("grandParent");
// let parent = document.getElementById("parent");
// let child = document.getElementById("child");

// grandParent.addEventListener("click", (e) => {
//   console.log("Grand Parent trigered");
//   e.stopPropagation();
// });

// parent.addEventListener(
//   "click",
//   (e) => {
//     console.log("Parent element trigerred");
//     e.stopPropagation();
//   },
//   true,
// );

// child.addEventListener("click", (e) => {
//   console.log("child element trigerrend");
//   e.stopPropagation();
//});

//! Event Delegation
// let mango = document.getElementById("mango");
// let apple = document.getElementById("apple");
// let banana = document.getElementById("banana");

// mango.addEventListener("click", (e) => {
//   console.log(e.target.innerText);
// });

// apple.addEventListener("click", (e) => {
//   console.log(e.target.innerText);
// });

// banana.addEventListener("click", (e) => {
//   console.log(e.target.innerText);
// });

// let list = document.getElementById("list");

// list.addEventListener("click", (e) => {
//   console.log(e);
//   console.log(e.target.innerText);
// });

//! Debouncing
let search = document.getElementById("search");
let timer;
search.addEventListener("input", (e) => {
  clearTimeout(timer);
  timer = setTimeout(() => {
    console.log(e.target.value);
  }, 2000);
});
