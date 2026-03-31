// IA#2 JavaScript

let cart = JSON.parse(localStorage.getItem("cart")) || [];

// ADD TO CART
function addToCart(name, price){
    cart.push({name, price});
    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Item added to cart");
}

// DISPLAY CART
function displayCart(){
    let container = document.getElementById("cartItems");
    if(!container) return;

    container.innerHTML = "";

    let subtotal = 0;

    cart.forEach((item, index)=>{
        subtotal += item.price;

        container.innerHTML += `
        <p>
        ${item.name} - $${item.price}
        <button onclick="removeItem(${index})">Remove</button>
        </p>`;
    });

    let tax = subtotal * 0.15;
    let total = subtotal + tax;

    document.getElementById("total").innerHTML =
        "Subtotal: $" + subtotal + "<br>" +
        "Tax: $" + tax.toFixed(2) + "<br>" +
        "Total: $" + total.toFixed(2);
}

// REMOVE ITEM
function removeItem(index){
    cart.splice(index,1);
    localStorage.setItem("cart", JSON.stringify(cart));
    displayCart();
}

// CLEAR CART
function clearCart(){
    cart = [];
    localStorage.removeItem("cart");
    displayCart();
}

// LOGIN VALIDATION
function login(){
    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;

    if(user === "" || pass === ""){
        alert("All fields required");
        return;
    }

    alert("Login successful");
}

// REGISTER VALIDATION
function register(){
    let email = document.getElementById("email").value;

    if(email === "" || !email.includes("@")){
        alert("Invalid email");
        return;
    }

    alert("Registered successfully");
}

// LOAD CART
document.addEventListener("DOMContentLoaded", function(){
    displayCart();
});