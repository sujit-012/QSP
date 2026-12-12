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

// let login = new Promise((resolve, reject) => {
//   // setTimeout(() => {
//   //   resolve("Login Successfull");
//   // }, 200);
//   resolve("Login Successfull");
// });

// let user = new Promise((resolve, reject) => {
//   resolve("User Verified");
// });

// let product = new Promise((resolve, reject) => {
//   resolve("Products displayed");
//   //reject("Products not displayed");
// });

//! all()
// Promise.all([login, user, product])
//   .then((res) => {
//     console.log(res);
//   })
//   .catch((err) => {
//     console.log(err);
//   });

//! allSettled()
// Promise.allSettled([login, user, product])
//   .then((res) => {
//     console.log(res);
//   })
//   .catch((err) => {
//     console.log(err);
//   });

//! race
// Promise.race([login, user, product])
//   .then((res) => {
//     console.log(res);
//   })
//   .catch((err) => {
//     console.log(err);
//   });

//! any
// Promise.any([login, user, product])
//   .then((res) => {
//     console.log(res);
//   })
//   .catch((err) => {
//     console.log(err);
//   });

// let y = new Promise(() => {});

// console.log(y);

// let x = fetch("https://dummyjson.com/users");
// // console.log(x);

// x.then((resObj) => {
//   return resObj.json();
// })
//   .then((data) => {
//     // console.log(data.limit);
//     // console.log(data.skip);
//     console.log(data.users);
//     // data.users.map((ele) =>
//     //   console.log(
//     //     `${ele.firstName} ${ele.lastName} is a ${ele.gender} from ${ele.address.city}`,
//     //   ),
//     // );

//     // data.users
//     //   .filter((ele) => {
//     //     return ele.gender == "female";
//     //   })
//     //   .map((ele) => {
//     //     console.log(ele.firstName);
//     //   });

//     data.users
//       .filter((ele) => {
//         return gender == "female" && role == "admin";
//       })
//       .map((ele) => {
//         console.log(ele);
//       });
//   })
//   .catch((err) => {
//     console.log(err);
//   });

// let x = fetch("https://dummyjson.com/recipes");
// console.log(x);

// x.then((resObj) => {
//   return resObj.json();
// }).then((data) => {
//   console.log(data.recipes);
//   data.recipes
//     .filter((ele) => {
//       return ele.cuisine == "Italian" && ele.rating > 4.5;
//     })
//     .map((ele) => {
//       console.log(`${ele.image}`);
//     });
// });

//! async and await is used to work ayncronized operation to syncronizely
//console.log("start");
async function apiFetching() {
  console.log("Entered in function");
  let products = await fetch("https://dummyjson.com/products");
  console.log(products);
  console.log("data is converting............");
  let data = await products.json();
  console.log("Data fetching.....");
  console.log(data);

  // x.then((resObj) => {
  //   console.log("data is converting............");
  //   return resObj.json();
  // }).then((data) => {
  //   console.log(data);
  //   console.log("Data fetching.....");
  // });

  console.log("Function excution completed");
}

// apiFetching();
// console.log("End");

// async function demo() {
//   return "Hello";
// }

// let x = demo();
// console.log(x);

async function recipesApi() {
  let recipes = await fetch("https://dummyjson.com/recipes");
  console.log(recipes);
  let data = await recipes.json();
  console.log(data);
}

// recipesApi();

// async function usersApi() {
//   try {
//     let users = await fetch("https://dummyjson.com/users");
//     console.log(users);
//     let data = await users.json();
//     console.log(data);
//   } catch (error) {
//     console.log("Incorrect api");
//   } finally {
//     console.log("Sujit");
//   }
// }

// let usersApi = async () => {
//   try {
//     let users = await fetch("https://dummyjson.com/users");
//     console.log(users);
//     let data = await users.json();
//     console.log(data);
//   } catch (error) {
//     console.log("Incorrect api");
//   } finally {
//     console.log("Sujit");
//   }
// };

// usersApi();

//!Time out function
//? 1. setTimeout
//? 2. setInterval

//! setTimout
// let x = setTimeout(() => {
//   console.log("Function Called");
// }, 3000);

// clearTimeout(x);

//! setInterval
let x = 0;
let timer = setInterval(() => {
  x++;
  console.log("Function is Called", x);
  if (x == 5) {
    clearInterval(timer);
  }
}, 1000);
