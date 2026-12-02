let login = () => {
  let info = document.getElementById("info").value;
  let pass = document.getElementById("pass").value;

  let x = localStorage.getItem("email");
  console.log(x);
  let y = localStorage.getItem("mobile");
  console.log(y);
  let z = localStorage.getItem("password");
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
