let cart = JSON.parse(localStorage.getItem("product")) || [];

let container = document.getElementById("cartContainer");

let summary = document.getElementById("summary");

// DISPLAY CART

let displayCart = () => {
  if (cart.length == 0) {
    container.innerHTML = `
            <div class="empty-cart">

                <i class="fa-solid fa-cart-shopping"></i>

                <h2>Your Cart is Empty!</h2>

                <p>You haven't added any products yet.</p>

                <a href="./product.html">Continue Shopping</a>

            </div>
        `;

    summary.innerHTML = "";

    return;
  }

  container.innerHTML = cart
    .map((ele, index) => {
      return `

        <div id="cartCard">

            <img src="${ele.thumbnail}">

            <div class="details">

                <h3>${ele.title}</h3>

                <p>${ele.description}</p>

                <h4>Price: $${ele.price}</h4>

                <h4>Rating: ${ele.rating}</h4>

                <div class="quantity">

                    <button onclick="decrease(${index})">-</button>

                    <span>${ele.quantity || 1}</span>

                    <button onclick="increase(${index})">+</button>

                </div>

                <button class="remove" onclick="removeProduct(${index})">

                    <i class="fa-solid fa-trash"></i>

                    Remove

                </button>

            </div>

        </div>

        `;
    })
    .join("");

  // CALCULATE TOTAL

  let total = cart.reduce((acc, ele) => {
    return acc + ele.price * (ele.quantity || 1);
  }, 0);

  summary.innerHTML = `

        <h2>Order Summary</h2>

        <div class="summary-row">

            <span>Total Products</span>

            <span>${cart.reduce((acc, ele) => acc + (ele.quantity || 1), 0)}</span>

        </div>

        <div class="summary-row">

            <span>Total Amount</span>

            <span>$${total.toFixed(2)}</span>

        </div>

        <button onclick="checkout()">

            Proceed to Checkout

            <i class="fa-solid fa-arrow-right"></i>

        </button>

    `;
};

// REMOVE PRODUCT

let removeProduct = (index) => {
  cart.splice(index, 1);

  localStorage.setItem("product", JSON.stringify(cart));

  displayCart();
};

// INCREASE QUANTITY

let increase = (index) => {
  if (!cart[index].quantity) {
    cart[index].quantity = 1;
  }

  cart[index].quantity++;

  localStorage.setItem("product", JSON.stringify(cart));

  displayCart();
};

// DECREASE QUANTITY

let decrease = (index) => {
  if (!cart[index].quantity) {
    cart[index].quantity = 1;
  }

  if (cart[index].quantity > 1) {
    cart[index].quantity--;
  }

  localStorage.setItem("product", JSON.stringify(cart));

  displayCart();
};

// CHECKOUT

let checkout = () => {
  alert("Thank you for shopping with ShopEase!");
};

// INITIAL DISPLAY

displayCart();
