let user = document.getElementById("userName");
let email = document.getElementById("email");
let mobile = document.getElementById("mobile");
let pass = document.getElementById("pass");
let btn = document.getElementById("btn");

console.log(user);
console.log(email);
console.log(mobile);
console.log(pass);
console.log(btn);
let allUser = JSON.parse(localStorage.getItem("user")) || [];

btn.addEventListener("click", (e) => {
  e.preventDefault();
  //   console.log(user.value);
  //   console.log(email.value);
  //   console.log(mobile.value);
  //   console.log(pass.value);

  if (user.value && email.value && mobile.value && pass.value) {
    let user1 = {
      userName: user.value,
      email: email.value,
      mobile: mobile.value,
      password: pass.value,
    };
    allUser.push(user1);
    console.log(allUser);
    user.value = "";
    email.value = "";
    mobile.value = "";
    pass.value = "";
    localStorage.setItem("user", JSON.stringify(allUser));
    window.location.href = "proLogin.html";
  } else {
    alert("Enter all the field");
  }
});
