// let arr1 = [10, 20, 30, 40, 50];
// let arr2 = [60, 70, 80, 90];
// let x = [...arr1, ...arr2];

// console.log(...arr);
// console.log(x);

// let obj1 = {
//   name: "Sujit Banafar",
//   mobile: 8411087916,
//   //   Relation: "Single",
// };

// let obj2 = {
//   name: "Kunal Fukat",
//   mobile: 7821942320,
// };

// let obj3 = { ...obj1, ...obj2 };
// // console.log(obj3);
// obj3.kjs = "hsjk";
// console.log(obj1);
// console.log(obj2);
// console.log(obj3);

//! Static method in promises
//? Promise.all();
//? Promise.allSettled();
//? Promise.race();
//? Promise.any()

let login = new Promise((resolve, reject) => {
  resolve("Login Successfull");
});

let user = new Promise((resolve, reject) => {
  resolve("User Verified");
});

let product = new Promise((resolve, reject) => {
  resolve("Products displayed");
  //reject("Products not displayed");
});

// Promise.all([login, user, product])
//   .then((res) => {
//     console.log(res);
//   })
//   .catch((err) => {
//     console.log(err);
//   });

Promise.allSettled([login, user, product])
  .then((res) => {
    console.log(res);
  })
  .catch((err) => {
    console.log(err);
  });
