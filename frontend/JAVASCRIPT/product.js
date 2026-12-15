let k = document.getElementById("box");
let totalProduct = [];
let cart = [];

let fetchingProduct = async () => {
  try {
    let productApi = await fetch("https://dummyjson.com/products");
    // console.log(productApi);
    let data = await productApi.json();
    // console.log(data);

    totalProduct = data.products;
    displayProducts(data.products);
  } catch (error) {
    console.log("Api Error");
  }
};
fetchingProduct();

let displayProducts = (products) => {
  // console.log(products);
  k.innerHTML = products
    .map((ele) => {
      return `
      <div id = "productCards">  
        <img src= ${ele.thumbnail}>
        <h3>name : ${ele.title}</h3> 
        <h4>price : ${ele.price}</h4>
        <h4>Rating : ${ele.rating}</h4>
        <p>${ele.description}</p>
        <h4>${ele.category}</h4>
        <button onclick='add(${JSON.stringify(ele)})'>Add cart</button>
      </div>`;
    })
    .join("");
};

let lowToHigh = () => {
  let arr = totalProduct;
  let x = arr.sort((a, b) => {
    return a.price - b.price;
  });

  console.log(x);
  displayProducts(x);
};

let highToLow = () => {
  let arr = totalProduct;
  arr.sort((a, b) => {
    return b.price - a.price;
  });

  displayProducts(arr);
};

let filterBeauty = () => {
  let arr = totalProduct;
  let x = arr.filter((ele) => {
    return ele.category == "beauty";
  });

  displayProducts(x);
};

let filterFragrances = () => {
  let arr = totalProduct;
  let x = arr.filter((ele) => {
    return ele.category == "fragrances";
  });
  displayProducts(x);
};

let filterFurniture = () => {
  let arr = totalProduct;
  let k = arr.filter((ele) => {
    return ele.category == "furniture";
  });
  displayProducts(k);
};

let filterGroceries = () => {
  let arr = totalProduct;
  let s = arr.filter((ele) => {
    return ele.category == "groceries";
  });
  displayProducts(s);
};

let filterProduct = () => {
  let value = document.getElementById("filter").value;

  if (value == "low") {
    lowToHigh();
  } else if (value == "high") {
    highToLow();
  } else if (value == "Beauty") {
    filterBeauty();
  } else if (value == "Fragrances") {
    filterFragrances();
  } else if (value == "Furniture") {
    filterFurniture();
  } else {
    filterGroceries();
  }
};

let add = (product) => {
  console.log(product);
  cart.push(product);
  localStorage.setItem("product", JSON.stringify(cart));
  console.log(cart);
};

let cart1 = () => {
  window.location.href = "cart.html";
};
