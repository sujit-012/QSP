//! Document Object Model
let x = document.getElementById("heading2");

console.log(x.innerText);
console.log(x.innerHTML);
// x.innerHTML = "<Button>Sujit</Button>";
x.style.backgroundColor = "green";
x.style.color = "white";
x.style.height = "50px";

// x.innerText = "Sujit";

change = () => {
  let y = document.getElementById("spider");
  console.log(y);
  y.src =
    "https://cdn.mos.cms.futurecdn.net/zMnisVnhSCtr7rVGXqGLqn-750-80.jpg.webp";

  x.innerText = "Hello Sujit!!";
  x.style.backgroundColor = "red";
  x.style.color = "white";
  x.style.height = "50px";
};
