let allUser = [];

let submit = () => {
  let username = document.getElementById("username").value;
  let mobileno = document.getElementById("mobileno").value;

  let user = {
    username: username,
    mobile: mobileno,
  };

  allUser.push(user);

  let x = JSON.stringify(allUser);
  localStorage.setItem("user", x);
  console.log(allUser);
};
