
let cart = [];

function addToCart(name, price) {
    cart.push({ name: name, price: price });
    updateCart();
    alert(name + " added to your cart!");
}

function updateCart() {
    let cartItems = document.getElementById("cart-items");
    let total = 0;

    cartItems.innerHTML = "";

    if (cart.length === 0) {
        cartItems.innerHTML = "Your cart is empty.";
    }

    cart.forEach(function(item, index) {
        total += item.price;

        cartItems.innerHTML += `
            <p>
                ${item.name} - Rs. ${item.price}
                <button onclick="removeItem(${index})">Remove</button>
            </p>
        `;
    });

    document.getElementById("cart-total").innerText =
        "Total: Rs. " + total;

    document.querySelector(".cart").innerText =
        "Cart (" + cart.length + ")";
}

function removeItem(index) {
    cart.splice(index, 1);
    updateCart();
}

console.log("SCENTORA Cart is ready!");

// Search Perfumes

function searchProducts() {
    let input = document.getElementById("searchInput").value.toUpperCase();

    let products = document.querySelectorAll(".product");

    products.forEach(function(product) {
        let name = product.querySelector("h3").innerText.toUpperCase();

        if (name.includes(input)) {
            product.style.display = "block";
        } else {
            product.style.display = "none";
        }
    });
}

// Newsletter Subscription

function subscribe() {
    let email = document.getElementById("emailInput").value;

    if (email === "") {
        alert("Please enter your email address!");
    } 
    else if (!email.includes("@") || !email.includes(".")) {
        alert("Please enter a valid email address!");
    } 
    else {
        document.getElementById("subscribeMessage").innerText =
            "Thank you for joining SCENTORA!";
        
        document.getElementById("emailInput").value = "";
    }
}
