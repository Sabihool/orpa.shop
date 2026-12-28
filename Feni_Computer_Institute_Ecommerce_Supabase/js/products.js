// Product catalogue and bag artwork, shared by the store and the admin panel.
// No database is used for products: admin edits are saved in this browser (localStorage).

const BAG_STYLES = {tote:"Tote", handbag:"Top handle", shoulder:"Shoulder", crossbody:"Crossbody", backpack:"Backpack", bucket:"Bucket", hobo:"Hobo", clutch:"Clutch", wallet:"Wallet", heart:"Heart bag"};
const BAG_COLORS = {rose:"#e4587f", blush:"#f2a7b8", berry:"#a8265a", wine:"#7a1f3d", coral:"#f07b6b", peach:"#f6b48f", cream:"#efdcc3", tan:"#c48a5a", cocoa:"#7b4b3a", black:"#38262f", lilac:"#b79ad6", sage:"#9db89a", sky:"#8fbbd9", butter:"#f1cf6d"};
const BAG_PATTERNS = {plain:"Plain", quilted:"Quilted", striped:"Striped", dotted:"Polka dot", bow:"With bow"};
const CATEGORIES = ["Handbags","Shoulder bags","Tote bags","Crossbody bags","Backpacks","Clutches & wallets"];

// name, description, price, category, Unsplash photo id, fallback drawing shape and colour
const CATALOGUE = [
 ["Rosalie Marble Bag","Soft pink with a polished, structured shape",2450,"Handbags","1681747685985-a401c271156c","handbag","blush"],
 ["Blush Atelier Bag","A refined pink bag for day and evening",2350,"Handbags","1641943093217-4a40b4e92a50","handbag","blush"],
 ["Fleur Heart Bag","Playful hearts and flowers on rose pink",2150,"Handbags","1634419446253-a1da206cf824","handbag","rose"],
 ["Twin Rose Bag","Sweet pink style with a neat silhouette",1950,"Handbags","1685800750376-f4497f5da428","handbag","rose"],
 ["Scarlet Signature Bag","Rich red with a confident, clean finish",2650,"Handbags","1584917865442-de89df76afd3","handbag","berry"],
 ["Ivory Grace Bag","Crisp white that lifts any outfit",2250,"Handbags","1682745230951-8a5aa9a474a0","handbag","cream"],
 ["Azure Porcelain Bag","Blue and white with a fresh, artful feel",2390,"Handbags","1652427019217-3ded1a356f10","handbag","sky"],
 ["Garden Muse Bag","Floral detail in blue and brown",2550,"Handbags","1591561954555-607968c989ab","handbag","sky"],
 ["Noir Silver Bag","Black with bright silver hardware",2690,"Handbags","1614179689702-355944cd0918","handbag","black"],
 ["Sable Classic Bag","Timeless black for work and dinners",2490,"Handbags","1590739225287-bd31519780c3","handbag","black"],
 ["Sapphire Day Bag","Deep blue with a structured body",2350,"Handbags","1594223274512-ad4803739b7c","handbag","sky"],
 ["Camel Heritage Bag","Warm brown that goes with everything",2590,"Handbags","1598532163257-ae3c6b2524b6","handbag","tan"],
 ["Maple Carry Bag","Earthy brown with roomy compartments",2290,"Handbags","1590874103328-eac38a683ce7","handbag","cocoa"],
 ["Peony Shoulder Bag","Petal pink that sits softly under the arm",1890,"Shoulder bags","1682628890923-e0d08e2e51f9","shoulder","blush"],
 ["Pearl Stroll Bag","White leather for bright afternoons",2090,"Shoulder bags","1609533928169-4ca295689762","shoulder","cream"],
 ["Alabaster Shoulder Bag","A clean white bag with relaxed charm",1850,"Shoulder bags","1506152983158-b4a74a01c721","shoulder","cream"],
 ["Quilted Champagne Bag","Beige quilting finished with a charm",2450,"Shoulder bags","1758171692659-024183c2c272","shoulder","cream"],
 ["Riviera Blue Bag","Cool blue, easy on the shoulder",1750,"Shoulder bags","1632282003890-020318a49e62","shoulder","sky"],
 ["Cobalt Hand Carry","Bold blue to brighten neutral outfits",1950,"Shoulder bags","1560891958-68bb1fe7fb78","shoulder","sky"],
 ["Chestnut Curve Bag","Smooth brown with a soft outline",1790,"Shoulder bags","1691480250099-a63081ecfcb8","shoulder","tan"],
 ["Cinnamon Curve Bag","A warm everyday shoulder style",1690,"Shoulder bags","1691480150204-66dd1eb77391","shoulder","cocoa"],
 ["Walnut Weekend Bag","Generous, practical and polished",1990,"Shoulder bags","1575032617751-6ddec2089882","shoulder","cocoa"],
 ["Honey Table Bag","Golden brown with a tidy shape",1890,"Shoulder bags","1624687943971-e86af76d57de","shoulder","tan"],
 ["Pastel Promenade Tote","Gentle shades for carefree days",1450,"Tote bags","1778996525689-cbbbc33a5185","tote","blush"],
 ["Artisan Leather Tote","Roomy leather for office and campus",2790,"Tote bags","1760624294582-5341f33f9fa4","tote","tan"],
 ["Sunlit Noir Tote","A black bag with plenty of presence",1990,"Tote bags","1705909237050-7a7625b47fac","tote","black"],
 ["Mocha Notebook Tote","Space for books, phone and essentials",1850,"Tote bags","1654707636750-ab67a11b21b7","tote","cocoa"],
 ["Gallery Colour Tote","A cheerful pick in leather",2150,"Tote bags","1758499537503-315ca95c010b","tote","coral"],
 ["Dove Satchel","Soft grey with golden buckles",2250,"Crossbody bags","1605733513597-a8f8341084e6","crossbody","cream"],
 ["Mist Crossbody","Understated grey with a long strap",1650,"Crossbody bags","1559563458-527698bf5295","crossbody","black"],
 ["Stone Path Crossbody","Hands free and ready to explore",1490,"Crossbody bags","1523779105320-d1cd346ff52b","crossbody","cocoa"],
 ["Sienna Sling","Slim brown sling for light carrying",1550,"Crossbody bags","1600857062241-98e5dba7f214","crossbody","tan"],
 ["Meadow Satchel","Vintage charm with a buckled front",2350,"Crossbody bags","1473188588951-666fce8e7c68","crossbody","cocoa"],
 ["Autumn Sling","Pairs beautifully with earthy tones",1590,"Crossbody bags","1595326995002-3c708e5caed7","crossbody","cocoa"],
 ["Little Market Sling","A small bag with handmade character",1190,"Crossbody bags","1758188408858-0f5389c35f50","crossbody","tan"],
 ["Ruby Leather Backpack","Red leather with a tailored look",2850,"Backpacks","1622560480654-d96214fdc887","backpack","berry"],
 ["Cocoa Leather Backpack","Smart enough for class and travel",2750,"Backpacks","1622560482379-c9813322e95a","backpack","cocoa"],
 ["Everyday Campus Backpack","Easy, comfortable and practical",1690,"Backpacks","1660359472599-a17143b27f2c","backpack","sage"],
 ["Blossom Hand Clutch","A pink accent for special occasions",1350,"Clutches & wallets","1683921590274-a83862cb11c3","clutch","rose"],
 ["Cotton Candy Clutch","Light pink and easy to hold",1150,"Clutches & wallets","1632282004682-abdd423d2837","clutch","blush"],
 ["Silver Cloud Clutch","Muted grey for elegant evenings",1250,"Clutches & wallets","1683921470299-b8f0f3331657","clutch","lilac"],
 ["Petal Wallet","Compact pink for cards and cash",650,"Clutches & wallets","1789110854510-ff3f689101e1","wallet","blush"],
 ["Cherry Leather Wallet","Red leather with a slim profile",750,"Clutches & wallets","1618785572542-09eea56869b1","wallet","berry"]
];

const photoLink = id => "https://images.unsplash.com/photo-"+id;
const DEFAULT_PRODUCTS = CATALOGUE.map(([name,desc,price,category,photo,style,color],i)=>({id:i+101,name,desc,price,category,style,color,pattern:"plain",image:photoLink(photo)}));
const CATALOGUE_VERSION = "2";
const PRODUCTS_KEY = "shopease-products";

function loadProducts(){
  try{
    const saved = JSON.parse(localStorage.getItem(PRODUCTS_KEY));
    if(saved && saved.version===CATALOGUE_VERSION && Array.isArray(saved.items)) return saved.items;
  }catch(e){}
  return DEFAULT_PRODUCTS.map(p=>({...p}));
}
function escapeText(s){return String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}

// ---------- Bag illustrations ----------
let bagSerial = 0;
function shade(hex,amount){
  const n=parseInt(hex.slice(1),16), to=amount<0?0:255, t=Math.abs(amount);
  return "#"+[n>>16,(n>>8)&255,n&255].map(c=>Math.round(c+(to-c)*t).toString(16).padStart(2,"0")).join("");
}
function bagSVG(p){
  const c=BAG_COLORS[p.color]||BAG_COLORS.rose, dark=shade(c,-.22), deep=shade(c,-.4), light=shade(c,.3);
  const gold="#d9a441", id="bag"+(++bagSerial), style=BAG_STYLES[p.style]?p.style:"tote";
  const line=(d,col,w)=>`<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>`;
  const shapes={
    tote:{body:"M48 78H152L163 168Q164 176 155 176H45Q36 176 37 168Z",back:line("M70 82C70 24 130 24 130 82",deep,8),front:line("M48 92H152",dark,2),bow:[100,108]},
    handbag:{body:"M46 92Q48 82 60 82H140Q152 82 154 92L166 164Q167 174 156 174H44Q33 174 34 164Z",back:line("M72 86C72 36 128 36 128 86",deep,9),front:`<path d="M52 82H148L144 112Q100 134 56 112Z" fill="${dark}"/><rect x="91" y="112" width="18" height="15" rx="4" fill="${gold}"/>`,bow:[100,146]},
    shoulder:{body:"M36 106Q36 96 48 96H152Q164 96 164 106L160 148Q158 162 142 162H58Q42 162 40 148Z",back:line("M50 102C54 28 146 28 150 102",deep,7),front:`<path d="M37 104Q37 96 48 96H152Q163 96 163 104L160 120Q100 142 40 120Z" fill="${dark}"/><circle cx="100" cy="130" r="7" fill="${gold}"/>`,bow:[100,146]},
    crossbody:{body:"M50 96Q50 88 60 88H140Q150 88 150 96V154Q150 168 136 168H64Q50 168 50 154Z",back:line("M56 96C62 6 138 6 144 96",deep,4),front:`<path d="M50 96Q50 88 60 88H140Q150 88 150 96V118Q100 152 50 118Z" fill="${dark}"/><circle cx="100" cy="132" r="7" fill="${gold}"/>`,bow:[100,150]},
    backpack:{body:"M52 98C52 58 72 46 100 46S148 58 148 98V164Q148 176 136 176H64Q52 176 52 164Z",back:line("M84 50C84 24 116 24 116 50",deep,7)+line("M56 90Q32 124 52 166",deep,9)+line("M144 90Q168 124 148 166",deep,9),front:`<path d="M68 124Q68 116 76 116H124Q132 116 132 124V160Q132 166 126 166H74Q68 166 68 160Z" fill="${dark}"/>`+line("M68 92Q100 68 132 92",deep,3)+line("M80 130H120",gold,3),bow:[100,144]},
    bucket:{body:"M54 78H146L154 160Q152 176 100 176T46 160Z",back:line("M62 80C58 14 142 14 138 80",deep,6),front:`<ellipse cx="100" cy="78" rx="46" ry="9" fill="${deep}"/>`+line("M54 96Q100 112 146 96",gold,4)+line("M100 104L92 130M100 104L110 126",gold,3),bow:[100,142]},
    hobo:{body:"M34 90Q62 112 100 112T166 90Q180 168 100 172Q20 168 34 90Z",back:line("M40 96C44 24 156 24 160 96",deep,10),front:line("M48 118Q100 142 152 118",dark,3)+`<circle cx="40" cy="96" r="6" fill="${gold}"/><circle cx="160" cy="96" r="6" fill="${gold}"/>`,bow:[100,142]},
    clutch:{body:"M32 92Q32 84 42 84H158Q168 84 168 92V148Q168 158 158 158H42Q32 158 32 148Z",back:line("M40 92C20 26 180 26 160 92",gold,2.5),front:`<path d="M34 88Q36 84 42 84H158Q164 84 166 88L100 130Z" fill="${dark}"/><circle cx="100" cy="128" r="7" fill="${gold}"/>`,bow:[100,146]},
    wallet:{body:"M42 78Q42 68 52 68H148Q158 68 158 78V152Q158 162 148 162H52Q42 162 42 152Z",back:"",front:line("M46 92H154",deep,2)+`<path d="M122 102H158V132H122Q112 132 112 117T122 102Z" fill="${dark}"/><circle cx="126" cy="117" r="6" fill="${gold}"/>`,bow:[82,130]},
    heart:{body:"M100 174C62 148 36 126 36 100C36 82 50 70 68 70C82 70 94 78 100 90C106 78 118 70 132 70C150 70 164 82 164 100C164 126 138 148 100 174Z",back:line("M54 82C54 0 146 0 146 82",gold,4),front:line("M52 98Q54 84 68 82",light,5),bow:[100,112]}
  };
  const s=shapes[style];
  let pattern="";
  if(p.pattern==="quilted") for(let x=-160;x<=200;x+=24) pattern+=line(`M${x} 40L${x+160} 200`,light,1.6)+line(`M${x+160} 40L${x} 200`,light,1.6);
  if(p.pattern==="striped") for(let x=38;x<180;x+=24) pattern+=`<rect x="${x}" y="30" width="11" height="160" fill="#fff" opacity=".42"/>`;
  if(p.pattern==="dotted") for(let y=56,r=0;y<190;y+=18,r++) for(let x=34+(r%2)*10;x<180;x+=20) pattern+=`<circle cx="${x}" cy="${y}" r="3.6" fill="#fff" opacity=".8"/>`;
  let bow="";
  if(p.pattern==="bow"){const [x,y]=s.bow, b=shade(c,p.color==="berry"||p.color==="wine"?.55:-.35);
    bow=`<g transform="translate(${x} ${y})" fill="${b}"><path d="M0 0C-12-14-28-12-24 0C-28 12-12 14 0 0C12-14 28-12 24 0C28 12 12 14 0 0Z"/><path d="M-3 3L-14 24L-6 22L-2 27L2 5ZM3 3L14 24L6 22L2 27L-2 5Z"/><circle r="6" fill="${shade(b,-.2)}"/></g>`}
  return `<svg class="bag-svg" viewBox="0 0 200 200" role="img" aria-label="${escapeText(p.name)}"><ellipse cx="100" cy="182" rx="64" ry="7" fill="#6b1d3d" opacity=".13"/>${s.back}<defs><clipPath id="${id}"><path d="${s.body}"/></clipPath></defs><path d="${s.body}" fill="${c}"/><g clip-path="url(#${id})">${pattern}<rect x="0" y="0" width="62" height="200" fill="#fff" opacity=".1"/></g>${s.front}${bow}</svg>`;
}
// Photos are links, so the website stays light. Unsplash links are resized to fit the screen.
function photoURL(src,width,height){
  if(!src.startsWith("https://images.unsplash.com/")) return src;
  return src.split("?")[0]+`?auto=format&q=80&w=${width}`+(height?`&h=${height}&fit=crop`:"&fit=max");
}
function productPicture(p,sizes="(max-width:760px) 50vw, 300px"){
  if(!p.image) return bagSVG(p);
  const srcset=p.image.startsWith("https://images.unsplash.com/")?` srcset="${[400,700,1100,1600].map(w=>`${escapeText(photoURL(p.image,w,Math.round(w*1.25)))} ${w}w`).join(", ")}" sizes="${sizes}"`:"";
  return `<img src="${escapeText(photoURL(p.image,700,875))}"${srcset} alt="${escapeText(p.name)}" loading="lazy" data-style="${escapeText(p.style)}" data-color="${escapeText(p.color)}">`;
}
// If a photo link cannot load, show the drawn bag instead of a broken picture.
document.addEventListener("error",e=>{const img=e.target;if(img.tagName==="IMG"&&img.dataset.style)img.outerHTML=bagSVG({name:img.alt,style:img.dataset.style,color:img.dataset.color,pattern:"plain"})},true);
