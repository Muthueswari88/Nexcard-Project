
const products = [
    {id:1, name:"Smart Watch", price:1499, category:"Electronics", image:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"},
    {id:2, name:"Headphones", price:999, category:"Electronics", image:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"},
    {id:3, name:"Laptop", price:45000, category:"Electronics", image:"https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500"},
    {id:4, name:"Smartphone", price:18000, category:"Electronics", image:"https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500"},
    {id:5, name:"Shoes", price:1299, category:"Fashion", image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"},
    {id:6, name:"T-Shirt", price:599, category:"Fashion", image:"https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500"},
    {id:7, name:"Handbag", price:1499, category:"Fashion", image:"https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500"},
    {id:8, name:"Sunglasses", price:499, category:"Accessories", image:"https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500"},
    {id:9, name:"Backpack", price:899, category:"Accessories", image:"https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500"},
    {id:10, name:"Wall Clock", price:799, category:"Home", image:"https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?w=500"},
    {id:11, name:"Table Lamp", price:1199, category:"Home", image:"https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500"},
    {id:12, name:"Coffee Mug", price:299, category:"Home", image:"https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=500"}
];

let cart = [];
let category = "All";

const displayProducts = () => {
    let search = document.getElementById("search").value.toLowerCase();

    let result = products.filter(p =>
        p.name.toLowerCase().includes(search) &&
        (category === "All" || p.category === category)
    );

    document.getElementById("productList").innerHTML =
    result.map(p => `
        <div class="card">
            <img src="${p.image}" alt="${p.name}">
            <h3>${p.name}</h3>
            <p>${p.category}</p>
            <p class="price">₹${p.price}</p>
            <button onclick="addCart(${p.id})">Add to Cart</button>
        </div>
    `).join("");
};

const filterCategory = (value) => {
    category = value;
    displayProducts();
};

const addCart = (id) => {
    let item = cart.find(p => p.id === id);

    if (item) {
        item.quantity++;
    } else {
        let product = products.find(p => p.id === id);
        cart.push({...product, quantity:1});
    }

    updateCart();
    alert("Product added to cart!");
};

const updateCart = () => {
    let count = cart.reduce((sum, p) => sum + p.quantity, 0);

    document.getElementById("cartCount").innerText = count;

    let total = cart.reduce((sum, p) =>
        sum + p.price * p.quantity, 0);

    document.getElementById("total").innerText =
        "Total: ₹" + total;

    document.getElementById("cartItems").innerHTML =
    cart.length ? cart.map(p => `
        <div class="cart-item">
            <span>${p.name} - ₹${p.price}</span>
            <div>
                <button onclick="changeQty(${p.id},-1)">-</button>
                ${p.quantity}
                <button onclick="changeQty(${p.id},1)">+</button>
                <button onclick="removeItem(${p.id})">Remove</button>
            </div>
        </div>
    `).join("") : "<p>Your cart is empty!</p>";
};

const changeQty = (id, amount) => {
    let item = cart.find(p => p.id === id);
    item.quantity += amount;

    if (item.quantity <= 0) {
        removeItem(id);
    } else {
        updateCart();
    }
};

const removeItem = (id) => {
    cart = cart.filter(p => p.id !== id);
    updateCart();
};

const showCart = () => {
    document.getElementById("cartSection").classList.remove("hidden");
    document.getElementById("checkoutSection").classList.add("hidden");
    document.getElementById("confirmation").classList.add("hidden");
    document.getElementById("cartSection").scrollIntoView();
};

const closeCart = () => {
    document.getElementById("cartSection").classList.add("hidden");
    document.getElementById("products").scrollIntoView();
};

const checkout = () => {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    document.getElementById("checkoutSection").classList.remove("hidden");

    let total = cart.reduce((sum, p) =>
        sum + p.price * p.quantity, 0);

    document.getElementById("checkoutTotal").innerText =
        "Order Total: ₹" + total;

    document.getElementById("checkoutSection").scrollIntoView();
};

document.getElementById("orderForm").addEventListener("submit", function(e) {
    e.preventDefault();

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    let name = document.getElementById("customerName").value;
    let payment = document.getElementById("payment").value;

    let total = cart.reduce((sum, p) =>
        sum + p.price * p.quantity, 0);

    let orderId = "NEX" + Date.now().toString().slice(-6);

    document.getElementById("orderMessage").innerHTML =
        "Thank you, " + name + "!<br>" +
        "Order ID: " + orderId + "<br>" +
        "Payment: " + payment + "<br>" +
        "Total Amount: ₹" + total;

    document.getElementById("cartSection").classList.add("hidden");
    document.getElementById("checkoutSection").classList.add("hidden");
    document.getElementById("confirmation").classList.remove("hidden");

    cart = [];
    updateCart();

    document.getElementById("confirmation").scrollIntoView();
});

displayProducts();
updateCart();
