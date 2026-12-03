let register = () => {
  let email = document.getElementById("email").value;
  let mob = document.getElementById("mobile").value;
  let pass = document.getElementById("pass").value;

  let user = {};
  user.email = email;
  user.mobile = mob;
  user.password = pass;

  let x = JSON.stringify(user);
  localStorage.setItem("User", x);

  // localStorage.clear();
  if (email && mob >= 6000000000 && mob <= 9999999999 && pass) {
    // localStorage.setItem("email", email);
    // localStorage.setItem("mobile", mob);
    // localStorage.setItem("password", pass);
    // alert("Account created successfully");
  } else if (!email) {
    alert("Please enter the email");
  } else if (!pass) {
    alert("Enter a password");
  } else {
    alert("Enter a valid number");
  }
};

let login = () => {
  window.location.href = "login1.html";
};

// localStorage.clear();
