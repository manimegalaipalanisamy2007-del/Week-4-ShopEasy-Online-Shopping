let cart = [];

function addToCart(name, price) {

let product = {
    name: name,
    price: price
};

cart.push(product);

updateCart();

alert(name + " added to cart successfully!");

}

function updateCart() {

let cartItems = document.getElementById("cartItems");
let total = document.getElementById("total");
let cartCount = document.getElementById("cartCount");

cartItems.innerHTML = "";

let totalAmount = 0;

if (cart.length === 0) {
    cartItems.innerHTML = "<p>Your cart is empty.</p>";
}

cart.forEach(function(item, index) {

    totalAmount += item.price;

    let div = document.createElement("div");

    div.innerHTML = `
        <p>
            ${item.name} - ₹${item.price}
            <button onclick="removeItem(${index})">
                Remove
            </button>
        </p>
    `;

    cartItems.appendChild(div);
});

total.innerText = totalAmount;

cartCount.innerText = cart.length;

}

function removeItem(index) {

cart.splice(index, 1);

updateCart();

}

function clearCart() {

cart = [];

updateCart();

alert("Cart cleared successfully!");

}

updateCart();