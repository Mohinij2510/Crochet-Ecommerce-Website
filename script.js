const products = [
  { id:1, name:"Tulip Bouquet", price:49.00, category:"gifts" },
  { id:2, name:"Guitar chain", price:29.00, category:"key chains" },
  { id:3, name:"Home accessory", price:19.00, category:"home" },
  { id:4, name:"Orange Watermelon muskmelon", price:30.00, category:"key chains" },
  { id:5, name:"Pinky Charms", price:60.00, category:"key chains" },
  { id:6, name:"Sunflower bag", price:49.00, category:"accessories" },
  { id:7, name:"Lily Flower", price:20.00, category:"key chains" },
  { id:8, name:"Yarn to cactus", price:50.00, category:"home" },
  { id:9, name:"Chicken Chef", price:30.00, category:"home" },
  { id:10, name:"Crochet bag", price:40.00, category:"accessories" },
  { id:11, name:"Avocado Pattern", price:30.00, category:"key chains" },
  { id:12, name:"Flower Wall Art", price:50.00, category:"home" },
  { id:13, name:"Floral Granny Square", price:70.00, category:"home" },
  { id:14, name:"Floral Drawstring Bag", price:40.00, category:"accessories" },
  { id:15, name:"Red Bow Clutch Bag", price:50.00, category:"accessories" },
  { id:17, name:"Cherry Blossom Tree", price:80.00, category:"home" },
  { id:18, name:"Floral Curtain", price:30.00, category:"home" },
  { id:19, name:"Hanging Basket", price:40.00, category:"home" },
  { id:20, name:"Crochet Bookmark", price:30.00, category:"accessories" },
  { id:21, name:"White Flower Bouquet", price:30.00, category:"gifts" },
  { id:22, name:"Floral Bookmarks", price:30.00, category:"accessories" },
  { id:23, name:"Fingerless Mittens", price:30.00, category:"accessories" },
  { id:24, name:"Cute Bracelets", price:20.00, category:"gifts" },
  { id:25, name:"Strawberry Headphones", price:30.00, category:"accessories" },
  { id:26, name:"Floral Phone Cord Cover", price:20.00, category:"gifts" },
  { id:27, name:"Camera Pattern Keychain", price:30.00, category:"key chains" },
  { id:28, name:"Crochet Bags", price:50.00, category:"accessories" },
  { id:29, name:"Bird Crochet Phone Case", price:40.00, category:"gifts" },
  { id:30, name:"Sunflower Wall Organizer", price:50.00, category:"home" },
  { id:31, name:"Lavender Bow Bag", price:40.00, category:"accessories" },
  { id:32, name:"Rose Bouquet", price:30.00, category:"gifts" },
  { id:33, name:"USA Crafts", price:49.00, category:"home" },
  { id:35, name:"Flower Coasters", price:40.00, category:"home" }
];

let wishlist = [];
let cart = [];
let currentView = "shop";

/* ================= VIEW ================= */

function showView(view){
  document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
  document.getElementById("view-"+view).classList.add("active");
  document.getElementById('view-wishlist').classList.add('hidden');

  currentView = view;

  if(view === "cart") renderCart();

  else if (view === 'wishlist') {
  document.getElementById('view-wishlist').classList.remove('hidden');
  renderWishlist();
}
/*function showView(view){

  currentView = view;

  // Hide all sections
  document.getElementById('view-shop').classList.add('hidden');
  document.getElementById('view-detail').classList.add('hidden');
  document.getElementById('view-cart').classList.add('hidden');
  document.getElementById('view-wishlist').classList.add('hidden');

  // Show selected section
  if(view === "shop"){
    document.getElementById('view-shop').classList.remove('hidden');
    renderProducts(activeCategory);
  }

  else if(view === "detail"){
    document.getElementById('view-detail').classList.remove('hidden');
  }

  else if(view === "cart"){
    document.getElementById('view-cart').classList.remove('hidden');
    renderCart();
  }

  else if(view === "wishlist"){
    document.getElementById('view-wishlist').classList.remove('hidden');
    renderWishlist();
  }

  // Scroll to top
  document.getElementById('app').scrollTop = 0;
}
*/


}

function goBack(){
  showView("shop");
}

/* ================= PRODUCTS ================= */

function renderProducts(filter="all"){
  const grid = document.getElementById("product-grid");
  grid.innerHTML = "";

  const filtered = filter==="all"
      ? products
      : products.filter(p => p.category===filter);

  filtered.forEach(p=>{

    const imagePath = `images/id_${p.id}.jpg`;

    grid.innerHTML += `
      <div class="product-card" onclick="showDetail(${p.id})">
        <img src="${imagePath}"
             class="product-image"
             onerror="this.src='images/placeholder.jpg'">

        <h3>${p.name}</h3>
        <p class="price">₹${p.price.toFixed(2)}</p>

        <button class="add-btn"
          <button onclick="event.stopPropagation(); toggleWishlist(${p.id})"
            class="mt-2 text-red-500">❤️</button>

          onclick="event.stopPropagation(); addToCart(${p.id})">
          Add
        </button>
      </div>
    `;
  });
}

function filterCategory(cat){
  renderProducts(cat);
}

//search products
function searchProducts() {
  const value = document.getElementById("search-input").value.toLowerCase();

  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(value)
  );

  renderSearchResults(filtered);
}

function renderSearchResults(filteredProducts) {
  const grid = document.getElementById('product-grid');
  grid.innerHTML = '';

  filteredProducts.forEach((p, i) => {
    const card = document.createElement('div');
    card.className = 'product-card rounded-2xl overflow-hidden cursor-pointer anim-slide';
    card.style.cssText = `background-color:#fff; border:1px solid #e8ddd0;`;

    card.onclick = () => showProduct(p.id);

    card.innerHTML = `
      <div class="relative overflow-hidden" style="height:240px;">
        <img src="./images/id_${p.id}.jpg"
             class="w-full h-full object-cover">
      </div>

      <div class="p-5">
        <h3 class="font-display text-lg font-semibold">${p.name}</h3>
        <span class="text-lg font-bold">$${p.price.toFixed(2)}</span>
      </div>
    `;

    grid.appendChild(card);
  });
}

/* ================= DETAIL ================= */

function showDetail(id){
  const p = products.find(x => x.id === id);
  const container = document.getElementById("detail-content");

  const imagePath = `images/id_${id}.jpg`;

  container.innerHTML = `
    <h2>${p.name}</h2>

    <img src="${imagePath}" 
         class="detail-image"
         onerror="this.src='images/placeholder.jpg'">

    <p class="price">₹${p.price.toFixed(2)}</p>

    <button class="add-btn" onclick="addToCart(${p.id})">
      Add to Cart
    </button>
  `;

  showView("detail");
}

/* ================= WISHLIST ================= */

function toggleWishlist(id){
  if(wishlist.includes(id)){
    wishlist = wishlist.filter(x => x !== id);
  } else {
    wishlist.push(id);
  }

  updateWishlistBadge();
  renderWishlist();
}

function updateWishlistBadge(){
  const el = document.getElementById("wishlist-count");
  if(wishlist.length > 0){
    el.style.display = "flex";
    el.textContent = wishlist.length;
  } else {
    el.style.display = "none";
  }
}

function renderWishlist(){
  const container = document.getElementById("wishlist-items");
  container.innerHTML = "";

  wishlist.forEach(id=>{
    const p = products.find(x=>x.id===id);

    container.innerHTML += `
      <div class="flex items-center gap-4 mb-4">
        <img src="./images/id_${p.id}.jpg"
             class="w-16 h-16 object-cover rounded-lg">
        <div>
          <h4>${p.name}</h4>
          <p>$${p.price.toFixed(2)}</p>
        </div>
      </div>
    `;
  });
}

/* ================= CART ================= */

function addToCart(id){
  const p = products.find(x => x.id === id);
  const existing = cart.find(c => c.id === id);

  if(existing){
    existing.qty++;
  } else {
    cart.push({
      id: p.id,
      name: p.name,
      price: p.price,
      qty: 1
    });
  }

  updateBadge();
}

function updateBadge(){
  const total = cart.reduce((s,c)=>s+c.qty,0);
  document.getElementById("cart-count").innerText = total;
}

/* ================= RENDER CART ================= */

function renderCart(){
  const items = document.getElementById("cart-items");
  const summary = document.getElementById("cart-summary");

  items.innerHTML = "";
  let subtotal = 0;

  if(cart.length === 0){
    items.innerHTML = "<p>Your cart is empty</p>";
    summary.innerHTML = "";
    return;
  }

  cart.forEach(item => {

    subtotal += item.price * item.qty;

    const imagePath = `images/id_${item.id}.jpg`;

    const div = document.createElement("div");
    div.className = "cart-item";

    div.innerHTML = `
      <img src="${imagePath}" 
           class="cart-img"
           onerror="this.src='images/placeholder.jpg'">

      <div class="cart-info">
        <h4>${item.name}</h4>
        <p>₹${item.price.toFixed(2)}</p>

        <div class="cart-controls">
          <button onclick="updateQty(${item.id}, -1)">−</button>
          <span>${item.qty}</span>
          <button onclick="updateQty(${item.id}, 1)">+</button>
        </div>
      </div>

      <div class="cart-total">
        ₹${(item.price * item.qty).toFixed(2)}
      </div>
    `;

    items.appendChild(div);
  });

  summary.innerHTML = `
    <h3>Total: ₹${subtotal.toFixed(2)}</h3>
  `;
}

function updateQty(id, delta){
  const item = cart.find(c => c.id === id);
  if(!item) return;

  item.qty += delta;

  if(item.qty <= 0){
    cart = cart.filter(c => c.id !== id);
  }

  updateBadge();
  renderCart();
}

/* ================= INIT ================= */

renderProducts();
