const products = [
  {id:1,title:"The Great Gatsby",author:"F. Scott Fitzgerald",category:"Fiction",price:299,rating:4.7,icon:"📕",description:"A classic story of dreams, love and ambition."},
  {id:2,title:"The Silent Patient",author:"Alex Michaelides",category:"Fiction",price:349,rating:4.6,icon:"📘",description:"A gripping psychological mystery."},
  {id:3,title:"The Hobbit",author:"J. R. R. Tolkien",category:"Fiction",price:399,rating:4.9,icon:"📗",description:"An unforgettable fantasy adventure."},
  {id:4,title:"Atomic Habits",author:"James Clear",category:"Non-Fiction",price:450,rating:4.8,icon:"📙",description:"Small habits that can create lasting change."},
  {id:5,title:"A Brief History of Time",author:"Stephen Hawking",category:"Non-Fiction",price:420,rating:4.6,icon:"📔",description:"Explore big questions about our universe."},
  {id:6,title:"The Little Prince",author:"Antoine de Saint-Exupéry",category:"Children's Books",price:250,rating:4.8,icon:"📒",description:"A thoughtful, timeless tale for all ages."},
  {id:7,title:"Animal Stories",author:"Various Authors",category:"Children's Books",price:199,rating:4.4,icon:"📚",description:"Fun stories for young readers."},
  {id:8,title:"Daily Journal",author:"BookNook Essentials",category:"Stationery",price:149,rating:4.5,icon:"📓",description:"A simple notebook for thoughts and plans."},
  {id:9,title:"Color Pen Set",author:"BookNook Essentials",category:"Stationery",price:99,rating:4.3,icon:"🖊️",description:"Bright pens for notes and creative work."},
  {id:10,title:"Think and Grow Rich",author:"Napoleon Hill",category:"Non-Fiction",price:320,rating:4.5,icon:"📗",description:"A classic book on goals and mindset."},
  {id:11,title:"Mystery at Midnight",author:"A. R. Wells",category:"Fiction",price:279,rating:4.2,icon:"📕",description:"A small town secret turns into a puzzle."},
  {id:12,title:"Art Supply Kit",author:"BookNook Essentials",category:"Stationery",price:299,rating:4.7,icon:"🎨",description:"A starter kit for drawing and sketching."}
];
let cart = {};
let wishlist = [];
let orders = [];

const money = value => "₹" + value.toFixed(2);
const grid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const sortFilter = document.getElementById("sortFilter");

function renderProducts() {
  const term = searchInput.value.trim().toLowerCase();
  const category = categoryFilter.value;
  let shown = products.filter(p =>
    (category === "All" || p.category === category) &&
    (p.title.toLowerCase().includes(term) || p.author.toLowerCase().includes(term) || p.category.toLowerCase().includes(term))
  );
  if (sortFilter.value === "price-low") shown.sort((a,b) => a.price-b.price);
  if (sortFilter.value === "price-high") shown.sort((a,b) => b.price-a.price);
  if (sortFilter.value === "rating") shown.sort((a,b) => b.rating-a.rating);
  document.getElementById("resultCount").textContent = `${shown.length} item(s)`;
  grid.innerHTML = shown.length ? shown.map(p => `
    <article class="product-card">
      <div class="book-art ${p.category === "Stationery" ? "stationery" : ""}">${p.icon}</div>
      <div class="product-info">
        <h3>${p.title}</h3><p class="author">by ${p.author}</p>
        <p class="description">${p.description}</p>
        <div class="product-meta"><span class="price">${money(p.price)}</span><span class="rating">★ ${p.rating}</span></div>
        <div class="card-actions"><button class="button" onclick="addToCart(${p.id})">Add to cart</button><button class="wish-btn" title="Add to wishlist" aria-label="Add ${p.title} to wishlist" onclick="toggleWishlist(${p.id})">${wishlist.includes(p.id) ? "♥" : "♡"}</button></div>
      </div>
    </article>`).join("") : '<div class="empty">No items found. Try another search.</div>';
}
function addToCart(id) { cart[id] = (cart[id] || 0) + 1; renderCart(); }
function changeQty(id, delta) {
  cart[id] = (cart[id] || 0) + delta;
  if (cart[id] <= 0) delete cart[id];
  renderCart();
}
function removeFromCart(id) { delete cart[id]; renderCart(); }
function renderCart() {
  const entries = Object.entries(cart);
  document.getElementById("cartCount").textContent = entries.reduce((sum, [,qty]) => sum + qty, 0);
  const container = document.getElementById("cartItems");
  if (!entries.length) container.innerHTML = '<div class="empty">Your cart is empty. Add a book or stationery item to begin.</div>';
  else container.innerHTML = entries.map(([id,qty]) => {
    const p = products.find(item => item.id === Number(id));
    return `<div class="cart-row"><div><h3>${p.title}</h3><p>${money(p.price)} each · Subtotal: ${money(p.price*qty)}</p></div><div class="qty-controls"><button aria-label="Decrease quantity" onclick="changeQty(${p.id},-1)">−</button><span>${qty}</span><button aria-label="Increase quantity" onclick="changeQty(${p.id},1)">+</button><button class="remove-btn" onclick="removeFromCart(${p.id})">Remove</button></div></div>`;
  }).join("");
  const total = entries.reduce((sum,[id,qty]) => sum + products.find(p => p.id === Number(id)).price*qty,0);
  document.getElementById("cartTotal").textContent = money(total);
}
function toggleWishlist(id) {
  wishlist = wishlist.includes(id) ? wishlist.filter(item => item !== id) : [...wishlist,id];
  renderProducts(); renderWishlist();
}
function renderWishlist() {
  const box = document.getElementById("wishlistItems");
  box.innerHTML = wishlist.length ? wishlist.map(id => {
    const p = products.find(item => item.id === id);
    return `<span class="wishlist-item">${p.icon} ${p.title} <button class="wish-btn" onclick="toggleWishlist(${id})" aria-label="Remove ${p.title} from wishlist">×</button></span>`;
  }).join("") : "No saved items yet. Use the ♡ button on a product to save it here.";
}
searchInput.addEventListener("input", renderProducts);
categoryFilter.addEventListener("change", renderProducts);
sortFilter.addEventListener("change", renderProducts);
document.getElementById("checkoutButton").addEventListener("click", () => {
  if (!Object.keys(cart).length) { alert("Your cart is empty. Add an item first."); return; }
  document.getElementById("checkout").scrollIntoView({behavior:"smooth"});
});
document.getElementById("checkoutForm").addEventListener("submit", event => {
  event.preventDefault();
  if (!Object.keys(cart).length) { document.getElementById("checkoutMessage").textContent = "Your cart is empty. Add an item before placing an order."; return; }
  const data = new FormData(event.target);
  const total = Object.entries(cart).reduce((sum,[id,qty]) => sum + products.find(p => p.id === Number(id)).price*qty,0);
  orders.unshift({name:data.get("name"),total,date:new Date().toLocaleDateString()});
  document.getElementById("checkoutMessage").textContent = `Demo order placed successfully for ${money(total)}. No real payment was taken.`;
  cart = {}; renderCart(); renderOrders(); event.target.reset();
});
document.getElementById("loginForm").addEventListener("submit", event => {
  event.preventDefault();
  const data = new FormData(event.target);
  document.getElementById("loginMessage").textContent = `Welcome, ${data.get("loginName")}! This is a simulated sign-in; no account was created.`;
});
document.getElementById("contactForm").addEventListener("submit", event => {
  event.preventDefault();
  document.getElementById("contactMessage").textContent = "Thank you! Your demo message has been recorded on this page only.";
  event.target.reset();
});
function renderOrders() {
  document.getElementById("orderHistory").innerHTML = orders.length ? orders.map(o => `<p>${o.date} · ${o.name} · ${money(o.total)}</p>`).join("") : "Your demo orders will appear here.";
}
document.getElementById("menuToggle").addEventListener("click", () => document.getElementById("navLinks").classList.toggle("open"));
document.querySelectorAll("#navLinks a").forEach(a => a.addEventListener("click", () => document.getElementById("navLinks").classList.remove("open")));
document.getElementById("year").textContent = new Date().getFullYear();
renderProducts(); renderCart(); renderWishlist();
