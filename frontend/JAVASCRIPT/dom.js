// //! Document Object Model

//! Selection method

//? 1. getElementById();
//? 2. getElementByClassName();
//? 3. getElementByTagName();
//? 4. querySelectors();
//? 5. querySelectorsAll();

//! 1. getElementById();
// let x = document.getElementById("heading2");

// console.log(x.innerText);
// console.log(x.innerHTML);
// // x.innerHTML = "<Button>Sujit</Button>";
// x.style.backgroundColor = "green";
// x.style.color = "white";
// x.style.height = "50px";

// // x.innerText = "Sujit";

// change = () => {
//   let y = document.getElementById("spider");
//   console.log(y);
//   y.src =
//     "https://cdn.mos.cms.futurecdn.net/zMnisVnhSCtr7rVGXqGLqn-750-80.jpg.webp";

//   x.innerText = "Hello Sujit!!";
//   x.style.backgroundColor = "red";
//   x.style.color = "white";
//   x.style.height = "50px";
// };

//! 2. getElementByClassName();
// let x = document.getElementsByClassName("heading1");
// console.log(x); //* HTML collection will come

//! 3
// let y = document.getElementsByTagName("h1");
// console.log(y); //* Here We will get Array of collection

// //! 4 querySelector()
// let a = document.querySelector("#frontend");
// console.log(a);
// let b = document.querySelector(".heading1");
// console.log(b);
// let c = document.querySelector("h1");
// console.log(c);

//? only first tag it will select

//! 4 querySelectorAll();
// let x = document.querySelectorAll(".heading1");
// console.log(x);

// let y = document.querySelectorAll("h1");
// console.log(y);
//* NodeList(3) [h1.heading1, h1.heading1, h1.heading1]
//* dom.js:58
//* NodeList(5) [h1#frontend, h1.heading1, h1.heading1, h1.heading1, h1]

// let x = document.getElementById("box");
// console.log(x);
// x.style.height = "300px";
// x.style.width = "300px";
// x.style.border = "1px solid red";

// // x.innerHTML = "<h1>Hello WebTech</h1>";

// let heading = document.createElement("h1");

// heading.id = "heading1";
// heading.innerText = "Hello WebTech";

// console.log(heading);

// let head = document.createElement("h1");
// head.id = "heading2";
// head.innerText = "Hello HTML";

// console.log(head);

// x.appendChild(heading);
// x.appendChild(head);

//x.append(heading, head);
// x.append(heading);

// let x = document.getElementById("box");
// console.log(x);
// x.style.height = "300px";
// x.style.width = "300px";
// x.style.border = "1px solid red";

// // let animal = ["Dog", "Cat", "Rat", "Tiger"];

// // x.innerHTML = animal.map((ele) => `<h1>${ele}</h1>`).join("");

// let user = [
//   {
//     name: "sujit",
//     mobile: 8411087916,
//   },

//   {
//     name: "Ram",
//     mobile: 9876543212,
//   },

//   {
//     name: "Ravan",
//     mobile: 8976541356,
//   },
// ];

// x.innerHTML = user
//   .map((ele) => {
//     return `<h1>${ele.name} : ${ele.mobile}</h1>`;
//   })
//   .join("");

// //!Difference between HTML Collection and NodeList

// let box = document.getElementById("box");
// let heading = document.getElementsByClassName("heading");
// console.log(heading);

// box.style.width = "300px";
// box.style.height = "300px";
// box.style.border = "2px solid";

// let x = document.createElement("h1");
// x.className = "heading";
// x.innerText = "Hello JavaScript";
// box.append(x);

// console.log(heading.length);

let x = document.getElementById("username");
console.log(x);

let sh = document.getElementById("showbtn");

x.placeholder = "change Password";

// console.log(typeof x.value);
// x.value = "Sujit";

x.type = "password";

let textField = () => {
  console.log(x.value);
  // x.value = "";
};

let btn = true;
let show = () => {
  if (btn) {
    x.type = "text";
    sh.innerText = "Hide";
    btn = false;
  } else {
    x.type = "password";
    sh.innerText = "Show";
    btn = true;
  }
};
