// Firebase Config
const firebaseConfig = {
  apiKey: "AIzaSyC4-UT5yhW0pw-JimIfJQOdXEQjZcwZNDw",
  authDomain: "titan-watch-2afac.firebaseapp.com",
  projectId: "titan-watch-2afac",
  storageBucket: "titan-watch-2afac.appspot.com",
  messagingSenderId: "710165993591",
  appId: "1:710165993591:web:b671a8a0dfcc130b8a8e72",
  measurementId: "G-0WTKWELP97"
};
firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();

let cart = [];

function addToCart(name, price) {
  cart.push({ name, price });
  alert(name + " added to cart");
  showCart();
}

function showCart() {
  const cartDiv = document.getElementById("cartItem");
  cartDiv.innerHTML = "";
  let total = 0;
  cart.forEach((item) => {
    total += item.price;
    cartDiv.innerHTML += `<div class='cart-item'><span>${item.name}</span><span>₹${item.price}</span></div>`;
  });
  document.getElementById("total").innerText = total;
}

function placeOrder() {
  if (cart.length === 0) { alert("Cart is empty"); return; }
  db.collection("orders").add({
    items: cart,
    timestamp: new Date()
  }).then(() => {
    alert("✅ Order placed successfully!");
    cart = [];
    showCart();
  }).catch((error) => {
    console.error("Error placing order: ", error);
  });
}

function filterProducts(category) {
  const products = document.querySelectorAll('.product');
  products.forEach(p => {
    if (category === 'all' || p.dataset.category === category) {
      p.style.display = 'block';
    } else {
      p.style.display = 'none';
    }
  });
}

// Show all products on load
filterProducts('all');
