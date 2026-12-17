let info = document.getElementById("info");
let pass = document.getElementById("pass");
let btn = document.getElementById("btn");

console.log(info);
console.log(pass);
console.log(btn);

let allUser = JSON.parse(localStorage.getItem("user"));
console.log(allUser);

btn.addEventListener("click", (e) => {
  e.preventDefault();
  let x = allUser.some((ele) => {
    return (
      (ele.email == info.value || ele.mobile == info.value) &&
      ele.password == pass.value
    );
  });

  if (x) {
    window.location.href = "product.html";
  } else {
    alert("Enter a vlid credential");
  }
});
