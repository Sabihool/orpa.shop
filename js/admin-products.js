// Product manager for the admin panel. Order loading and login stay in admin.js.
(() => {
  const $ = id => document.getElementById(id);
  const form = $("product-form"), list = $("product-list"), search = $("admin-search");
  let items = loadProducts(), editingId = null, photo = "";

  const fill = (name, entries) => form.elements[name].innerHTML = entries.map(([v,t]) => `<option value="${escapeText(v)}">${escapeText(t)}</option>`).join("");
  fill("category", CATEGORIES.map(c => [c,c]));
  fill("style", Object.entries(BAG_STYLES));
  fill("color", Object.keys(BAG_COLORS).map(c => [c, c[0].toUpperCase()+c.slice(1)]));
  fill("pattern", Object.entries(BAG_PATTERNS));

  function toast(msg){const t=$("toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2600)}

  function save(next){
    try{localStorage.setItem(PRODUCTS_KEY, JSON.stringify({version:CATALOGUE_VERSION, items:next}))}
    catch(e){toast("Browser storage is full. Use a smaller photo or remove one.");return false}
    items = next; renderList(); return true;
  }

  function renderPreview(){
    const e = form.elements;
    $("preview").innerHTML = productPicture({name:e.name.value||"Preview", style:e.style.value, color:e.color.value, pattern:e.pattern.value, image:photo});
    $("remove-photo").hidden = !photo;
    $("art-fields").hidden = !!photo;
    document.querySelector(".hint").hidden = !!photo;
  }

  function renderList(){
    const q = search.value.trim().toLowerCase();
    const shown = items.filter(p => (p.name+" "+p.category).toLowerCase().includes(q));
    $("product-count").textContent = items.length + " in store";
    list.innerHTML = shown.length ? shown.map(p => `<div class="product-row"><div class="thumb">${productPicture(p,"60px")}</div><div><b>${escapeText(p.name)}</b><small>${escapeText(p.category)}, ৳${Number(p.price).toLocaleString("en-BD")}</small></div><button type="button" class="add-btn" data-edit="${p.id}">Edit</button><button type="button" class="link-btn" data-delete="${p.id}">Delete</button></div>`).join("") : '<div class="no-orders">No products found. Add one with the form.</div>';
  }

  function resetForm(){
    editingId = null; photo = ""; form.reset();
    $("form-title").textContent = "Add a product";
    $("save-product").textContent = "Add product";
    $("cancel-edit").hidden = true;
    renderPreview();
  }

  list.onclick = ev => {
    const edit = ev.target.closest("[data-edit]"), del = ev.target.closest("[data-delete]");
    if(edit){
      const p = items.find(x => x.id === Number(edit.dataset.edit));
      resetForm(); editingId = p.id; photo = p.image || "";
      for(const k of ["name","desc","price","category","style","color","pattern"]) form.elements[k].value = p[k];
      form.elements.link.value = photo.startsWith("http") ? photo : "";
      $("form-title").textContent = "Edit product";
      $("save-product").textContent = "Save changes";
      $("cancel-edit").hidden = false;
      renderPreview(); form.scrollIntoView({behavior:"smooth"});
    }
    if(del){
      const id = Number(del.dataset.delete), p = items.find(x => x.id === id);
      if(confirm(`Delete "${p.name}" from the store?`) && save(items.filter(x => x.id !== id))){
        if(editingId === id) resetForm();
        toast("Product deleted");
      }
    }
  };

  form.addEventListener("input", renderPreview);
  form.elements.link.addEventListener("change", ev => {
    const link = ev.target.value.trim();
    if(link && !/^https?:\/\//i.test(link)) return toast("Paste a link that starts with https://");
    photo = link; form.elements.photo.value = ""; renderPreview();
  });
  form.elements.photo.addEventListener("change", ev => {
    const file = ev.target.files[0];
    if(!file) return;
    const url = URL.createObjectURL(file), img = new Image();
    img.onload = () => {   // shrink the photo so it fits in browser storage
      const scale = Math.min(1, 600/Math.max(img.width, img.height)), canvas = document.createElement("canvas");
      canvas.width = Math.round(img.width*scale); canvas.height = Math.round(img.height*scale);
      const ctx = canvas.getContext("2d");
      ctx.fillStyle = "#fff"; ctx.fillRect(0,0,canvas.width,canvas.height);
      ctx.drawImage(img,0,0,canvas.width,canvas.height);
      photo = canvas.toDataURL("image/jpeg", .8); form.elements.link.value = "";
      URL.revokeObjectURL(url); renderPreview();
    };
    img.onerror = () => {URL.revokeObjectURL(url); toast("That file is not a picture. Choose a JPG or PNG.")};
    img.src = url;
  });
  $("remove-photo").onclick = () => {photo = ""; form.elements.photo.value = ""; form.elements.link.value = ""; renderPreview()};
  $("cancel-edit").onclick = resetForm;

  form.addEventListener("submit", ev => {
    ev.preventDefault();
    const e = form.elements, name = e.name.value.trim(), desc = e.desc.value.trim(), price = Number(e.price.value);
    if(!name || !desc || !(price > 0)) return toast("Enter a name, a description and a price.");
    const product = {id: editingId ?? Date.now(), name, desc, price, category:e.category.value, style:e.style.value, color:e.color.value, pattern:e.pattern.value, image:photo};
    const wasEditing = editingId !== null;
    const next = wasEditing ? items.map(p => p.id === editingId ? product : p) : [product, ...items];
    if(save(next)){resetForm(); toast(wasEditing ? "Changes saved" : "Product added")}
  });

  search.oninput = renderList;
  $("reset-products").onclick = () => {
    if(!confirm("Remove all your product changes and restore the original products?")) return;
    localStorage.removeItem(PRODUCTS_KEY); items = loadProducts(); resetForm(); renderList(); toast("Original products restored");
  };

  // Writes the current list into a new products.js, so changes work on any computer.
  $("export-products").onclick = async () => {
    try{
      const source = await (await fetch("js/products.js", {cache:"no-store"})).text();
      download(source);
    }catch(e){toast("Open the site with Live Server to download the file.")}
  };
  function download(source){
    const json = JSON.stringify(items, null, 1).replace(/</g, "\\u003c");
    const out = source
      .replace(/^const DEFAULT_PRODUCTS = .*$/m, () => "const DEFAULT_PRODUCTS = SAVED_PRODUCTS;")
      .replace(/^const CATALOGUE_VERSION = .*$/m, () => `const CATALOGUE_VERSION = "${Date.now()}";`)
      .replace(/\/\/ SAVED-START[\s\S]*?\/\/ SAVED-END\n/, "")
      .replace(/^const DEFAULT_PRODUCTS/m, () => `// SAVED-START\nconst SAVED_PRODUCTS = ${json};\n// SAVED-END\nconst DEFAULT_PRODUCTS`);
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([out], {type:"text/javascript"}));
    a.download = "products.js"; a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }

  document.querySelector(".tabs").onclick = ev => {
    const tab = ev.target.closest("[data-tab]");
    if(!tab) return;
    document.querySelectorAll("[data-tab]").forEach(b => {
      b.setAttribute("aria-pressed", b === tab);
      $(b.dataset.tab).hidden = b !== tab;
    });
    $("refresh-orders").hidden = tab.dataset.tab !== "orders-view";
  };

  resetForm(); renderList();
})();
