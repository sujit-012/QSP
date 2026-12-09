//!DESTRUCTURING

//! Q1. Extract the first and second elements from an array.

let students = ["Rahul", "Amit", "Sujit", "Priya", "Sneha"];

let [a, b] = students;

console.log(a, b);

//! Q2. Extract the first, third and fifth elements.

let numbers = [10, 20, 30, 40, 50];

let [first, , third, , fifth] = numbers;

console.log(first, third, fifth);

//! Q3. Extract the first two elements and collect remaining elements.

let fruits = ["Apple", "Mango", "Banana", "Orange", "Grapes"];

let [f1, f2, ...remaining] = fruits;

console.log(f1, f2, remaining);

//! Q4. Swap two variables using destructuring.

let x = 10;
let y = 20;

[x, y] = [y, x];

console.log(x, y);

//! Q5. Assign default values while destructuring.

let employee = ["Sujit"];

let [name, age = 22, city = "Pune"] = employee;

console.log(name, age, city);

//! Q6. Extract the first and last elements.

let colors = ["Red", "Green", "Blue", "Yellow", "Black"];

let [color1, , , , color2] = colors;

console.log(color1, color2);

//! Q7. Destructure a nested array.

let data = [10, 20, [30, 40]];

let [num1, num2, [num3, num4]] = data;

console.log(num1, num2, num3, num4);

//! Q8. Extract the second element from a nested array.

let values = [100, [200, 300], 400];

let [, [, value]] = values;

console.log(value);

//! Q9. Destructure an array returned by a function.

function getStudent() {
  return ["Sujit", 22, "Pune"];
}

let [studentName, studentAge, studentCity] = getStudent();

console.log(studentName, studentAge, studentCity);

//! Q10. Extract the first three elements and ignore the remaining elements.

let languages = ["Java", "JavaScript", "Python", "C++", "SQL"];

let [lang1, lang2, lang3] = languages;

console.log(lang1, lang2, lang3);

//! Q11. Extract name and age properties from an object.

let student = {
  name: "Sujit",
  age: 22,
  city: "Pune",
};

let { name: sName, age: sAge } = student;

console.log(sName, sAge);

//! Q12. Extract object properties using different variable names.

let emp = {
  empName: "Rahul",
  empSalary: 40000,
};

let { empName: eName, empSalary: salary } = emp;

console.log(eName, salary);

//! Q13. Assign default values during object destructuring.

let student1 = {
  name: "Amit",
  age: 23,
};

let { name: n, age: a1, city: c = "Mumbai" } = student1;

console.log(n, a1, c);

//! Q14. Extract properties from a nested object.

let employee1 = {
  name: "Sujit",
  address: {
    city: "Pune",
    state: "Maharashtra",
  },
};

let {
  name: empName1,
  address: { city: empCity, state },
} = employee1;

console.log(empName1, empCity, state);

//! Q15. Extract only the company name from an object.

let employee2 = {
  name: "Rahul",
  company: "Infosys",
  salary: 50000,
  location: "Pune",
};

let { company: comp } = employee2;

console.log(comp);

//! Q16. Extract first and last names using renamed variables.

let student2 = {
  firstName: "Sujit",
  lastName: "Banafar",
};

let { firstName: firstN, lastName: lastN } = student2;

console.log(firstN, lastN);

//! Q17. Destructure an object passed as a function parameter.

let student3 = {
  name: "Sujit",
  age: 22,
  marks: 85,
};

function display({ name, age, marks }) {
  console.log(name, age, marks);
}

display(student3);

//! Q18. Extract properties from an object containing an array.

let student4 = {
  name: "Rahul",
  subjects: ["Java", "SQL", "HTML"],
};

let {
  name: subName,
  subjects: [sub1, sub2, sub3],
} = student4;

console.log(subName, sub1, sub2, sub3);

//! Q19. Destructure an array of objects.

let employees = [
  { name: "Rahul", salary: 30000 },
  { name: "Amit", salary: 40000 },
  { name: "Sujit", salary: 50000 },
];

let [{ name: name1 }, { name: name2 }, { name: name3 }] = employees;

console.log(name1, name2, name3);

//! Q20. Extract nested object properties with default values.

let user = {
  name: "Sujit",
  details: {
    age: 22,
  },
};

let {
  name: userName,
  details: { age: userAge, city: userCity = "Pune" },
} = user;

console.log(userName, userAge, userCity);

//! PART 2: REST OPERATOR

//! Q1. Collect remaining array elements.

let arr1 = [10, 20, 30, 40, 50];

let [v1, v2, ...rest1] = arr1;

console.log(v1, v2, rest1);

//! Q2. Create a function that accepts any number of arguments and calculates their sum.

function sum(...numbers) {
  let total = 0;

  for (let num of numbers) {
    total += num;
  }

  return total;
}

console.log(sum(10, 20, 30, 40));

//! Q3. Create a function that accepts multiple student names and prints them.

function displayStudents(...students) {
  console.log(students);
}

displayStudents("Rahul", "Amit", "Sujit", "Priya");

//! Q4. Extract the first element and collect the remaining elements.

let fruits1 = ["Apple", "Mango", "Banana", "Orange"];

let [firstFruit, ...otherFruits] = fruits1;

console.log(firstFruit, otherFruits);

//! Q5. Collect remaining object properties.

let employee3 = {
  name: "Sujit",
  age: 22,
  salary: 40000,
  city: "Pune",
};

let { name: empN, ...details } = employee3;

console.log(empN, details);

//! Q6. Accept the first argument as a name and remaining arguments as marks.

function studentResult(name, ...marks) {
  console.log("Student:", name);
  console.log("Marks:", marks);
}

studentResult("Sujit", 80, 85, 90, 95);

//! Q7. Extract the first two properties and collect the remaining properties.

let product = {
  name: "Laptop",
  price: 50000,
  brand: "HP",
  color: "Silver",
  ram: "16GB",
};

let { name: productName, price, ...otherDetails } = product;

console.log(productName, price, otherDetails);

//! Q8. Create a function that finds the largest number using rest parameters.

function findLargest(...numbers) {
  let max = numbers[0];

  for (let num of numbers) {
    if (num > max) {
      max = num;
    }
  }

  return max;
}

console.log(findLargest(10, 50, 30, 90, 20));

//! Q9. Accept a category and multiple products.

function displayProducts(category, ...products) {
  console.log("Category:", category);

  for (let product of products) {
    console.log(product);
  }
}

displayProducts("Electronics", "Laptop", "Mobile", "Tablet", "Watch");

//! Q10. Separate the first and last elements and collect the middle elements.

let arr2 = [10, 20, 30, 40, 50, 60];

let [firstElement, ...remainingElements] = arr2;

let [lastElement, ...middleElements] = remainingElements.reverse();

console.log("First:", firstElement);
console.log("Last:", lastElement);
console.log("Middle:", middleElements.reverse());

//! PART 3: SPREAD OPERATOR (10 TASKS)

//! Q1. Copy one array into another array.

let original = [10, 20, 30, 40];

let copy = [...original];

console.log(copy);

//! Q2. Merge two arrays into a single array.

let boys = ["Rahul", "Amit", "Sujit"];

let girls = ["Priya", "Sneha", "Pooja"];

let allStudents = [...boys, ...girls];

console.log(allStudents);

//! Q3. Add new elements at the beginning and end of an array.

let fruits2 = ["Mango", "Banana"];

let newFruits = ["Apple", ...fruits2, "Orange"];

console.log(newFruits);

//! Q4. Find the largest number using the spread operator.

let arr3 = [10, 50, 30, 90, 20];

let maximum = Math.max(...arr3);

console.log(maximum);

//! Q5. Find the smallest number using the spread operator.

let arr4 = [10, 50, 30, 90, 20];

let minimum = Math.min(...arr4);

console.log(minimum);

//! Q6. Merge two objects.

let employee4 = {
  name: "Sujit",
  age: 22,
};

let company = {
  companyName: "Infosys",
  salary: 40000,
};

let employeeDetails = {
  ...employee4,
  ...company,
};

console.log(employeeDetails);

//! Q7. Copy an object and update one property without modifying the original object.

let student5 = {
  name: "Rahul",
  age: 22,
  city: "Pune",
};

let updatedStudent = {
  ...student5,
  city: "Mumbai",
};

console.log(student5);
console.log(updatedStudent);

//! Q8. Insert one array into another array.

let numbers1 = [10, 20, 30];

let numbers2 = [40, 50, 60];

let result = [...numbers1, 35, ...numbers2];

console.log(result);

//! Q9. Pass array elements as individual function arguments.

let numbers3 = [10, 20, 30];

function add(a, b, c) {
  return a + b + c;
}

console.log(add(...numbers3));

//! Q10. Combine multiple arrays and add additional elements.

let frontend = ["HTML", "CSS", "JavaScript"];

let backend = ["Java", "Node.js"];

let database = ["MySQL", "Oracle"];

let skills = [
  "Core Programming",
  ...frontend,
  ...backend,
  ...database,
  "Manual Testing",
];

console.log(skills);
