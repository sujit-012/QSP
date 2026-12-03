let login = () => {
  let info = document.getElementById("info").value;
  let pass = document.getElementById("pass").value;

  let a = JSON.parse(localStorage.getItem("User"));
  console.log(a);
  let x = a.email;
  console.log(x);
  let y = a.mobile;
  console.log(y);
  let z = a.password;
  console.log(z);

  if ((info == x || info == y) && pass == z) {
    alert("Login Successfully");
    window.location.href = "home.html";
  } else if (pass != z) {
    alert("Enter a valid password");
  } else {
    alert("Enter a valid number or email");
  }
};
