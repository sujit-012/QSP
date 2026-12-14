// let count = 0;

// let x = document.getElementById("count");
// let add = document.getElementById("inc");
// let sub = document.getElementById("dec");
// let res = document.getElementById("reset");

// sub.style.display = "none";
// res.style.display = "none";

// let inc = () => {
//   count++;
//   x.innerText = count;
//   sub.style.display = "block";
//   res.style.display = "block";
// };

// let dec = () => {
//   count--;
//   x.innerText = count;
//   if (count == 0) {
//     sub.style.display = "none";
//     res.style.display = "none";
//   }
// };

// let reset = () => {
//   count = 0;
//   x.innerText = count;

//   sub.style.display = "none";
//   res.style.display = "none";
// };

// // x.innerText = count;

// let x = document.getElementById("div1");
// let check = true;

// let circle = () => {
//   if (check) {
//     x.style.backgroundColor = "red";
//     x.style.borderRadius = "50%";
//     check = false;
//   } else {
//     x.style.backgroundColor = "green";
//     x.style.borderRadius = "0%";
//     check = true;
//   }
// };

let x = document.getElementById("counter");
let btn = document.getElementById("btn");

let check = true;
let interval;

let start = () => {
  if (check) {
    let count = 0;

    interval = setInterval(() => {
      count++;
      x.innerText = count;
    }, 1000);

    btn.innerText = "Stop";
    check = false;
  } else {
    clearInterval(interval);
    btn.innerText = "Start";
    check = true;
  }
};
