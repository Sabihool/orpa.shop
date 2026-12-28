let products = loadProducts();
let cart = JSON.parse(localStorage.getItem("shopease-bag") || "[]");
const money = n => "৳" + Number(n).toLocaleString("en-BD");
const grid=document.getElementById("product-grid"), drawer=document.getElementById("cart-drawer"), backdrop=document.getElementById("backdrop");
let activeCategory="All";
const search=document.getElementById("search"), sortBox=document.getElementById("sort"), chips=document.getElementById("chips");
function renderProducts(){
  const q=search.value.trim().toLowerCase();
  const list=products.filter(p=>(activeCategory==="All"||p.category===activeCategory)&&(p.name+" "+p.desc+" "+p.category).toLowerCase().includes(q));
  if(sortBox.value==="low")list.sort((a,b)=>a.price-b.price);
  if(sortBox.value==="high")list.sort((a,b)=>b.price-a.price);
  chips.innerHTML=["All",...CATEGORIES].map(c=>`<button type="button" class="chip" data-category="${escapeText(c)}" aria-pressed="${c===activeCategory}">${escapeText(c)}</button>`).join("");
  document.getElementById("result-count").textContent=list.length+(list.length===1?" piece":" pieces");
  grid.innerHTML=list.length?list.map(p=>`<article class="product-card"><div class="product-art"><button type="button" class="view-btn" data-view="${p.id}" aria-label="View ${escapeText(p.name)}">${productPicture(p)}</button><button class="add-btn" onclick="addToCart(${p.id})">Add to bag</button></div><h3>${escapeText(p.name)}</h3><p>${escapeText(p.desc)}</p><span class="price">${money(p.price)}</span></article>`).join(""):'<div class="empty grid-empty">No bags match your search. Try another word or choose All.</div>';
}
chips.onclick=e=>{const b=e.target.closest("[data-category]");if(b){activeCategory=b.dataset.category;renderProducts()}};
search.oninput=renderProducts;sortBox.onchange=renderProducts;
// Close-up view: loads the large photo (up to 4K) only when a bag is opened.
const viewer=document.getElementById("viewer");
grid.addEventListener("click",e=>{
  const button=e.target.closest("[data-view]"); if(!button)return;
  const p=products.find(x=>x.id===Number(button.dataset.view));
  document.getElementById("view-photo").innerHTML=p.image?`<img src="${escapeText(photoURL(p.image,3840))}" alt="${escapeText(p.name)}" data-style="${escapeText(p.style)}" data-color="${escapeText(p.color)}">`:bagSVG(p);
  document.getElementById("view-name").textContent=p.name;
  document.getElementById("view-desc").textContent=p.desc;
  document.getElementById("view-category").textContent=p.category;
  document.getElementById("view-price").textContent=money(p.price);
  document.getElementById("view-add").onclick=()=>{addToCart(p.id);viewer.classList.remove("show")};
  viewer.classList.add("show");
});
document.getElementById("view-close").onclick=()=>viewer.classList.remove("show");
viewer.onclick=e=>{if(e.target===viewer)viewer.classList.remove("show")};
document.addEventListener("keydown",e=>{if(e.key==="Escape"){viewer.classList.remove("show");modal.classList.remove("show");closeCart()}});
// Category pictures use the first bag of each category.
const tiles=document.getElementById("tiles");
tiles.innerHTML=CATEGORIES.map(c=>{const p=products.find(x=>x.category===c);return p?`<button type="button" class="tile" data-category="${escapeText(c)}"><span class="tile-photo">${productPicture(p,"(max-width:760px) 33vw, 190px")}</span><span>${escapeText(c)}</span></button>`:""}).join("");
tiles.onclick=e=>{const b=e.target.closest("[data-category]");if(b){activeCategory=b.dataset.category;renderProducts();document.getElementById("products").scrollIntoView()}};
// Drop cart items whose product was deleted in the admin panel.
function cleanCart(){cart=cart.filter(x=>products.some(p=>p.id===x.id))}
window.addEventListener("storage",e=>{if(e.key===PRODUCTS_KEY){products=loadProducts();cleanCart();renderProducts();saveCart()}});
function saveCart(){localStorage.setItem("shopease-bag",JSON.stringify(cart));renderCart()}
function addToCart(id){const item=cart.find(x=>x.id===id);if(item)item.qty++;else cart.push({id,qty:1});saveCart();showToast("Added to your bag")}
function changeQty(id,delta){const item=cart.find(x=>x.id===id);if(item){item.qty+=delta;if(item.qty<1)cart=cart.filter(x=>x.id!==id)}saveCart()}
function renderCart(){document.getElementById("cart-count").textContent=cart.reduce((a,x)=>a+x.qty,0);document.getElementById("cart-items").innerHTML=cart.length?cart.map(x=>{const p=products.find(y=>y.id===x.id);return `<div class="cart-row"><span class="thumb">${productPicture(p,"60px")}</span><div class="cart-info"><b>${escapeText(p.name)}</b><small>${money(p.price)} each</small></div><div class="qty"><button onclick="changeQty(${x.id},-1)">−</button>${x.qty}<button onclick="changeQty(${x.id},1)">+</button></div></div>`}).join(""):'<div class="empty">Your bag is empty.<br>Find something you love.</div>';const total=cart.reduce((a,x)=>a+products.find(p=>p.id===x.id).price*x.qty,0);document.getElementById("cart-total").textContent=money(total);document.getElementById("checkout-total").textContent=money(total)}
function openCart(){drawer.classList.add("open");backdrop.classList.add("show")}function closeCart(){drawer.classList.remove("open");backdrop.classList.remove("show")}
document.getElementById("cart-toggle").onclick=openCart;document.getElementById("close-cart").onclick=closeCart;backdrop.onclick=closeCart;
const modal=document.getElementById("checkout-modal");document.getElementById("checkout-open").onclick=()=>{if(!cart.length)return showToast("Your bag is empty");closeCart();modal.classList.add("show")};document.getElementById("checkout-close").onclick=()=>modal.classList.remove("show");
function showToast(msg){const t=document.getElementById("toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2600)}
document.getElementById("checkout-form").addEventListener("submit",async e=>{e.preventDefault();if(!supabaseReady)return showToast("Please add your Supabase URL and anon key in js/config.js");const f=new FormData(e.target),items=cart.map(x=>{const p=products.find(y=>y.id===x.id);return {product_id:p.id,name:p.name,price:p.price,quantity:x.qty}}),total=items.reduce((s,x)=>s+x.price*x.quantity,0);const order={customer_name:f.get("name").trim(),phone:f.get("phone").trim(),address:f.get("address").trim(),notes:f.get("notes").trim(),items,total,status:"New"};const {error}=await supabaseClient.from("orders").insert(order);if(error){console.error(error);showToast("Order could not be saved. Check Supabase setup.");return}cart=[];saveCart();modal.classList.remove("show");e.target.reset();showToast("Order placed successfully! Thank you.");});
cleanCart();renderProducts();renderCart();
