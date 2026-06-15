let cart = JSON.parse(localStorage.getItem("cart")) || [];

let cartCount = cart.length;

const cartDisplay = document.getElementById("cart-count");
const buttons = document.querySelectorAll(".add-to-cart-btn");

cartDisplay.innerText = cartCount;

// Checkout section create if not exists
let checkoutSection = document.getElementById("cart-items");

if (!checkoutSection) {
    const container = document.createElement("div");
    container.className = "container mt-5";

    container.innerHTML = `
        <hr>
        <h2>Checkout</h2>
        <ul id="cart-items"></ul>
        <h3>Total: ₹<span id="total-price">0</span></h3>
    `;

    document.body.appendChild(container);
}

const cartItems = document.getElementById("cart-items");
const totalDisplay = document.getElementById("total-price");

// Existing items show
let totalPrice = 0;

cart.forEach(item => {

    const li = document.createElement("li");
    li.innerText = `${item.name} - ₹${item.price}`;

    cartItems.appendChild(li);

    totalPrice += item.price;
});

totalDisplay.innerText = totalPrice;

// Add To Cart Logic
buttons.forEach(button => {

    button.addEventListener("click", () => {

        const product = {
            id: button.dataset.id,
            name: button.dataset.name,
            price: Number(button.dataset.price)
        };

        cart.push(product);

        localStorage.setItem(
            "cart",
            JSON.stringify(cart)
        );

        cartCount++;
        cartDisplay.innerText = cartCount;

        const li = document.createElement("li");
        li.innerText = `${product.name} - ₹${product.price}`;

        cartItems.appendChild(li);

        totalPrice += product.price;
        totalDisplay.innerText = totalPrice;

    });

});