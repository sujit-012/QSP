// let allUser = [];
// localStorage.clear();

// let submit = () => {
//   let username = document.getElementById("username").value;
//   let mobileno = document.getElementById("mobileno").value;

//   let user = {
//     username: username,
//     mobile: mobileno,
//   };

//   allUser.push(user);

//   let x = JSON.stringify(allUser);
//   localStorage.setItem("user", x);
//   console.log(allUser);
// };

// let users = [
//   {
//     name: "Ram",
//     mobile: 7896543271,
//   },
//   {
//     name: "Siya",
//     mobile: 8765432195,
//   },
//   {
//     name: "Ravan",
//     mobile: 9870892436,
//   },
// ];

// // console.log(users[0].name);

// users.map((ele) => {
//   console.log(`Username : ${ele.name} and mobile number : ${ele.mobile}`);
// });

let movies = [
  {
    name: "Ramayan",
    director: "Nitish Tiwari",
    cast: {
      hero: "Ranbir Kapoor",
      heroine: "Sai Pallavi",
      villan: "Yash",
    },
    language: ["Hindi", "English", "Tamil", "Telugu", "Kannada"],
    producer: "Namit Malhotra",
    genre: ["Drama", "Adventure", "History"],
    imdbrating: 8.2,
    collections: 1800,
    budget: 2000,
    runtime: 203,
    isReleased: true,
  },
  {
    name: "Pushpa 2: The Rule",
    director: "Sukumar",
    cast: {
      hero: "Allu Arjun",
      heroine: "Rashmika Mandanna",
      villan: "Fahadh Faasil",
    },
    language: ["Telugu", "Hindi", "Tamil", "Malayalam", "Kannada"],
    producer: "Naveen Yerneni",
    genre: ["Action", "Drama", "Thriller"],
    imdbrating: 7.0,
    collections: 1800,
    budget: 500,
    runtime: 200,
    isReleased: true,
  },
  {
    name: "Kalki 2898 AD",
    director: "Nag Ashwin",
    cast: {
      hero: "Prabhas",
      heroine: "Deepika Padukone",
      villan: "Kamal Haasan",
    },
    language: ["Telugu", "Hindi", "Tamil", "Kannada", "Malayalam"],
    producer: "C. Aswani Dutt",
    genre: ["Sci-Fi", "Action", "Adventure"],
    imdbrating: 7.0,
    collections: 1040,
    budget: 600,
    runtime: 181,
    isReleased: true,
  },
  {
    name: "KGF Chapter 2",
    director: "Prashanth Neel",
    cast: {
      hero: "Yash",
      heroine: "Srinidhi Shetty",
      villan: "Sanjay Dutt",
    },
    language: ["Kannada", "Hindi", "Tamil", "Telugu", "Malayalam"],
    producer: "Vijay Kiragandur",
    genre: ["Action", "Drama", "Crime"],
    imdbrating: 8.2,
    collections: 1200,
    budget: 100,
    runtime: 168,
    isReleased: true,
  },
  {
    name: "RRR",
    director: "S. S. Rajamouli",
    cast: {
      hero: "N. T. Rama Rao Jr.",
      heroine: "Alia Bhatt",
      villan: "Ray Stevenson",
    },
    language: ["Telugu", "Hindi", "Tamil", "Kannada", "Malayalam"],
    producer: "D. V. V. Danayya",
    genre: ["Action", "Drama", "History"],
    imdbrating: 7.8,
    collections: 1200,
    budget: 550,
    runtime: 187,
    isReleased: true,
  },
  {
    name: "Jawan",
    director: "Atlee",
    cast: {
      hero: "Shah Rukh Khan",
      heroine: "Nayanthara",
      villan: "Vijay Sethupathi",
    },
    language: ["Hindi", "Tamil", "Telugu"],
    producer: "Gauri Khan",
    genre: ["Action", "Thriller", "Drama"],
    imdbrating: 7.0,
    collections: 1150,
    budget: 300,
    runtime: 169,
    isReleased: true,
  },
  {
    name: "Animal",
    director: "Sandeep Reddy Vanga",
    cast: {
      hero: "Ranbir Kapoor",
      heroine: "Rashmika Mandanna",
      villan: "Bobby Deol",
    },
    language: ["Hindi", "Telugu", "Tamil", "Malayalam", "Kannada"],
    producer: "Bhushan Kumar",
    genre: ["Action", "Crime", "Drama"],
    imdbrating: 6.1,
    collections: 900,
    budget: 100,
    runtime: 201,
    isReleased: true,
  },
  {
    name: "Chhaava",
    director: "Laxman Utekar",
    cast: {
      hero: "Vicky Kaushal",
      heroine: "Rashmika Mandanna",
      villan: "Akshaye Khanna",
    },
    language: ["Hindi", "Telugu"],
    producer: "Dinesh Vijan",
    genre: ["Action", "History", "Drama"],
    imdbrating: 7.3,
    collections: 800,
    budget: 130,
    runtime: 161,
    isReleased: true,
  },
  {
    name: "Stree 2",
    director: "Amar Kaushik",
    cast: {
      hero: "Rajkummar Rao",
      heroine: "Shraddha Kapoor",
      villan: "Sarkata",
    },
    language: ["Hindi"],
    producer: "Dinesh Vijan",
    genre: ["Horror", "Comedy", "Drama"],
    imdbrating: 7.0,
    collections: 875,
    budget: 60,
    runtime: 149,
    isReleased: true,
  },
  {
    name: "Brahmastra",
    director: "Ayan Mukerji",
    cast: {
      hero: "Ranbir Kapoor",
      heroine: "Alia Bhatt",
      villan: "Mouni Roy",
    },
    language: ["Hindi", "Tamil", "Telugu", "Malayalam", "Kannada"],
    producer: "Karan Johar",
    genre: ["Fantasy", "Adventure", "Action"],
    imdbrating: 5.6,
    collections: 430,
    budget: 410,
    runtime: 167,
    isReleased: true,
  },
  {
    name: "Singham Again",
    director: "Rohit Shetty",
    cast: {
      hero: "Ajay Devgn",
      heroine: "Kareena Kapoor",
      villan: "Arjun Kapoor",
    },
    language: ["Hindi"],
    producer: "Rohit Shetty",
    genre: ["Action", "Drama", "Crime"],
    imdbrating: 5.6,
    collections: 390,
    budget: 350,
    runtime: 144,
    isReleased: true,
  },
  {
    name: "Fighter",
    director: "Siddharth Anand",
    cast: {
      hero: "Hrithik Roshan",
      heroine: "Deepika Padukone",
      villan: "Rishabh Sawhney",
    },
    language: ["Hindi"],
    producer: "Mamta Anand",
    genre: ["Action", "Thriller", "Adventure"],
    imdbrating: 6.2,
    collections: 350,
    budget: 250,
    runtime: 166,
    isReleased: true,
  },
  {
    name: "Leo",
    director: "Lokesh Kanagaraj",
    cast: {
      hero: "Vijay",
      heroine: "Trisha Krishnan",
      villan: "Sanjay Dutt",
    },
    language: ["Tamil", "Telugu", "Hindi", "Malayalam", "Kannada"],
    producer: "S. S. Lalit Kumar",
    genre: ["Action", "Thriller", "Crime"],
    imdbrating: 7.2,
    collections: 620,
    budget: 250,
    runtime: 164,
    isReleased: true,
  },
  {
    name: "Devara Part 1",
    director: "Koratala Siva",
    cast: {
      hero: "N. T. Rama Rao Jr.",
      heroine: "Janhvi Kapoor",
      villan: "Saif Ali Khan",
    },
    language: ["Telugu", "Hindi", "Tamil", "Malayalam", "Kannada"],
    producer: "Sudhakar Mikkilineni",
    genre: ["Action", "Drama", "Thriller"],
    imdbrating: 6.0,
    collections: 400,
    budget: 300,
    runtime: 178,
    isReleased: true,
  },
  {
    name: "Hanu-Man",
    director: "Prasanth Varma",
    cast: {
      hero: "Teja Sajja",
      heroine: "Amritha Aiyer",
      villan: "Vinay Rai",
    },
    language: ["Telugu", "Hindi", "Tamil", "Kannada", "Malayalam"],
    producer: "K. Niranjan Reddy",
    genre: ["Fantasy", "Action", "Adventure"],
    imdbrating: 7.8,
    collections: 300,
    budget: 40,
    runtime: 158,
    isReleased: true,
  },
  {
    name: "Kantara",
    director: "Rishab Shetty",
    cast: {
      hero: "Rishab Shetty",
      heroine: "Sapthami Gowda",
      villan: "Kishore",
    },
    language: ["Kannada", "Hindi", "Tamil", "Telugu", "Malayalam"],
    producer: "Vijay Kiragandur",
    genre: ["Action", "Drama", "Thriller"],
    imdbrating: 8.2,
    collections: 400,
    budget: 16,
    runtime: 148,
    isReleased: true,
  },
  {
    name: "Bhool Bhulaiyaa 3",
    director: "Anees Bazmee",
    cast: {
      hero: "Kartik Aaryan",
      heroine: "Triptii Dimri",
      villan: "Vidya Balan",
    },
    language: ["Hindi"],
    producer: "Bhushan Kumar",
    genre: ["Horror", "Comedy", "Mystery"],
    imdbrating: 5.8,
    collections: 420,
    budget: 150,
    runtime: 158,
    isReleased: true,
  },
  {
    name: "Dangal",
    director: "Nitesh Tiwari",
    cast: {
      hero: "Aamir Khan",
      heroine: "Fatima Sana Shaikh",
      villan: "Girish Kulkarni",
    },
    language: ["Hindi", "Tamil", "Telugu"],
    producer: "Aamir Khan",
    genre: ["Drama", "Sports", "Biography"],
    imdbrating: 8.3,
    collections: 2000,
    budget: 70,
    runtime: 161,
    isReleased: true,
  },
  {
    name: "3 Idiots",
    director: "Rajkumar Hirani",
    cast: {
      hero: "Aamir Khan",
      heroine: "Kareena Kapoor",
      villan: "Omi Vaidya",
    },
    language: ["Hindi", "English"],
    producer: "Vidhu Vinod Chopra",
    genre: ["Comedy", "Drama", "Education"],
    imdbrating: 8.4,
    collections: 400,
    budget: 55,
    runtime: 170,
    isReleased: true,
  },
  {
    name: "Sita Ramam",
    director: "Hanu Raghavapudi",
    cast: {
      hero: "Dulquer Salmaan",
      heroine: "Mrunal Thakur",
      villan: "Rashmika Mandanna",
    },
    language: ["Telugu", "Hindi", "Tamil", "Malayalam"],
    producer: "C. Aswani Dutt",
    genre: ["Romance", "Drama", "War"],
    imdbrating: 8.5,
    collections: 90,
    budget: 30,
    runtime: 163,
    isReleased: true,
  },

  // Upcoming Movies (Not Released Yet)

  {
    name: "Love & War",
    director: "Sanjay Leela Bhansali",
    cast: {
      hero: "Ranbir Kapoor",
      heroine: "Alia Bhatt",
      villan: "Vicky Kaushal",
    },
    language: ["Hindi"],
    producer: "Sanjay Leela Bhansali",
    genre: ["Drama", "Romance", "War"],
    imdbrating: 0,
    collections: 0,
    budget: 350,
    runtime: 0,
    isReleased: false,
  },
  {
    name: "Spirit",
    director: "Sandeep Reddy Vanga",
    cast: {
      hero: "Prabhas",
      heroine: "Triptii Dimri",
      villan: "Vivek Oberoi",
    },
    language: ["Telugu", "Hindi", "Tamil", "Malayalam", "Kannada"],
    producer: "Bhushan Kumar",
    genre: ["Action", "Crime", "Thriller"],
    imdbrating: 0,
    collections: 0,
    budget: 300,
    runtime: 0,
    isReleased: false,
  },
  {
    name: "Varanasi",
    director: "S. S. Rajamouli",
    cast: {
      hero: "Mahesh Babu",
      heroine: "Priyanka Chopra",
      villan: "Prithviraj Sukumaran",
    },
    language: ["Telugu", "Hindi", "Tamil", "Malayalam", "Kannada"],
    producer: "K. L. Narayana",
    genre: ["Action", "Adventure", "Drama"],
    imdbrating: 0,
    collections: 0,
    budget: 1000,
    runtime: 0,
    isReleased: false,
  },
  {
    name: "Golmaal 5",
    director: "Rohit Shetty",
    cast: {
      hero: "Ajay Devgn",
      heroine: "Priyamani",
      villan: "Akshay Kumar",
    },
    language: ["Hindi"],
    producer: "Rohit Shetty",
    genre: ["Comedy", "Action", "Drama"],
    imdbrating: 0,
    collections: 0,
    budget: 150,
    runtime: 0,
    isReleased: false,
  },
  {
    name: "Naagzilla",
    director: "Mrighdeep Singh Lamba",
    cast: {
      hero: "Kartik Aaryan",
      heroine: "Preity Mukhundhan",
      villan: "Ravi Kishan",
    },
    language: ["Hindi"],
    producer: "Karan Johar",
    genre: ["Fantasy", "Comedy", "Adventure"],
    imdbrating: 0,
    collections: 0,
    budget: 100,
    runtime: 0,
    isReleased: false,
  },
];

// //! 1.
// movies.map((ele) => {
//   console.log(`Movie name is ${ele.name}`);
// });

//! 2
// movies.map((ele) => {
//   console.log(`Movie name is ${ele.name} and director is ${ele.director} `);
// });

//! 3
// movies.map((ele) => {
//   console.log(ele.name);
// });

// //! 4
// let x = movies.filter((ele) => {
//   return ele.imdbrating > 8;
// });

// x.map((ele) => {
//   console.log(ele.name);
// });

// //! 5
// let x = movies.filter((ele) => {
//   return ele.budget > 200;
// });

// x.map((ele) => {
//   console.log(ele.name);
// });

//! 6
// let x = movies.filter((ele) => {
//   return ele.collections > 500;
// });

// x.map((ele) => {
//   console.log(ele.name);
// });

// //! 7
// let x = movies.filter((ele) => {
//   return ele.isReleased == true;
// });

// x.map((ele) => {
//   console.log(ele.name);
// });

// //! 8
// let x = movies.filter((ele) => {
//   return ele.isReleased == false;
// });

// x.map((ele) => {
//   console.log(ele.name);
// });

//! 9
// console.log(movies.length);

// //! 10
// let x = movies.filter((ele) => {
//   return ele.runtime > 180;
// });

// x.map((ele) => {
//   console.log(ele.name);
// });

// //! 11
// movies.map((ele) => {
//   console.log(`Movie is ${ele.name} and hero is ${ele.cast.hero}`);
// });

// //! 12
// movies.map((ele) => {
//   console.log(`Movie is ${ele.name} and heroinew is ${ele.cast.heroine}`);
// });

// //! 13
// movies.map((ele) => {
//   console.log(`Movie is ${ele.name} and villan is ${ele.cast.villan}`);
// });

// //! 14
// let x = movies.filter((ele) => {
//   return ele.cast.hero == "Ranbir Kapoor";
// });

// x.map((ele) => {
//   console.log(ele.name);
// });

// //! 15
// let x = movies.filter((ele) => {
//   return ele.director == "S. S. Rajamouli";
// });

// x.map((ele) => {
//   console.log(ele.name);
// });

//! 16
// let x = movies.filter((ele) => {
//   return ele.producer == "Karan Johar";
// });

// x.map((ele) => {
//   console.log(ele.name);
// });

//! 17
let x = movies.filter((ele) => {
  return ele.language.filter((ele) => {
    return ele == "Hindi" && ele == "Telugu";
  });
});

x.map((ele) => {
  console.log(ele.name);
});
