"use strict";
var PRODUCTS=[
{id:1,name:"AEROLACE X1",cat:"Runners",price:289,old:340,rating:4.9,reviews:2314,badge:"HOT",stock:23,variant:"runner",desc:"Self-lacing racer that tightens to your gait mid-stride. Featherlight LunarCycle knit, explosive energy return.",specs:["AutoLace Neural in 0.3s","LunarCycle recycled knit upper","88% energy return foam","AI size-fit from gait scan","Weight: 212g (US 9)"],sizes:[7,8,9,10,11,12,13],colors:[{name:"Acid Lime",main:"#C8FF2E",accent:"#FF5A1F"},{name:"Solar Orange",main:"#FF5A1F",accent:"#141310"},{name:"Arctic Teal",main:"#17C3B2",accent:"#F3EFE3"}]},
{id:2,name:"LEVITRON GHOST",cat:"Concept",price:499,old:599,rating:4.8,reviews:1187,badge:"LIMITED",stock:7,variant:"concept",desc:"Our levitating flagship. Anti-grav pods hover 2cm off the ground and glow when you are feeling fast.",specs:["2cm levitation hover pods","MoodReactive pigment threads","Holographic laces","Titanium-mesh heel counter","Weight: 198g (US 9)"],sizes:[8,9,10,11,12],colors:[{name:"Ghost White",main:"#F3EFE3",accent:"#C8FF2E"},{name:"Acid Lime",main:"#C8FF2E",accent:"#141310"},{name:"Solar Orange",main:"#FF5A1F",accent:"#17C3B2"}]},
{id:3,name:"MOODSHIFT PULSE",cat:"Street",price:219,old:259,rating:4.7,reviews:3402,badge:"NEW",stock:41,variant:"street",desc:"Colour-shifting street icon. Calm teal at rest, electric lime when your heart rate climbs. Crowd magnet.",specs:["MoodReactive upper threads","Chunky OrbitFoam midsole","Holographic lace set included","Recycled lunar composite","Weight: 268g (US 9)"],sizes:[7,8,9,10,11,12],colors:[{name:"Arctic Teal",main:"#17C3B2",accent:"#C8FF2E"},{name:"Acid Lime",main:"#C8FF2E",accent:"#FF5A1F"},{name:"Bone",main:"#E8E0C8",accent:"#FF5A1F"}]},
{id:4,name:"CLIMAFLEX TRAILBOOT",cat:"Boots",price:329,old:0,rating:4.8,reviews:964,badge:"",stock:18,variant:"boot",desc:"Climate-adaptive trail boot. Holds 21 degrees inside from -18C ridgelines to desert noon. Walk smug.",specs:["ClimaAdapt phase-change sole","Waterproof LunarCycle shell","Aggressive zero-G tread","Heated insole option in app","Weight: 412g (US 9)"],sizes:[7,8,9,10,11,12,13],colors:[{name:"Trail Tan",main:"#C89B6A",accent:"#141310"},{name:"Ink Black",main:"#2B2B26",accent:"#C8FF2E"},{name:"Solar Orange",main:"#FF5A1F",accent:"#F3EFE3"}]},
{id:5,name:"COURT ZERO-G",cat:"Court",price:199,old:230,rating:4.6,reviews:1876,badge:"",stock:35,variant:"court",desc:"Feather court shoe with zero-grip herringbone and a heel counter tuned for jump landings.",specs:["Zero-G herringbone outsole","Court-tuned ankle collar","Breathable LunarCycle mesh","AI-fit wide/narrow toggle","Weight: 224g (US 9)"],sizes:[7,8,9,10,11,13],colors:[{name:"Court White",main:"#F3EFE3",accent:"#FF5A1F"},{name:"Acid Lime",main:"#C8FF2E",accent:"#141310"},{name:"Arctic Teal",main:"#17C3B2",accent:"#F3EFE3"}]},
{id:6,name:"LUNARITE RECYCLED",cat:"Concept",price:379,old:0,rating:4.9,reviews:743,badge:"LIMITED",stock:11,variant:"concept",desc:"Woven from 100 percent recycled lunar regolith composite. Each pair ships with its Moon-origin certificate.",specs:["100% recycled lunar composite","Levitation-ready midsole","Numbered limited edition","Moon-origin digital certificate","Weight: 201g (US 9)"],sizes:[8,9,10,11],colors:[{name:"Lunar Grey",main:"#B8B2A0",accent:"#C8FF2E"},{name:"Acid Lime",main:"#C8FF2E",accent:"#141310"},{name:"Bone",main:"#F3EFE3",accent:"#FF5A1F"}]},
{id:7,name:"NEON DRIFT RUNNER",cat:"Runners",price:249,old:289,rating:4.7,reviews:1520,badge:"HOT",stock:29,variant:"runner",desc:"Night-run favourite with reflective drift stripes and a mood glow that pulses with your cadence.",specs:["Cadence-reactive glow stripes","AutoLace Neural lite","Max-cushion OrbitFoam","Reflective night pack","Weight: 218g (US 9)"],sizes:[7,8,9,10,11,12,13],colors:[{name:"Solar Orange",main:"#FF5A1F",accent:"#C8FF2E"},{name:"Acid Lime",main:"#C8FF2E",accent:"#141310"},{name:"Ink Black",main:"#2B2B26",accent:"#FF5A1F"}]}
];
PRODUCTS=PRODUCTS.concat([
{id:8,name:"CHUNK ORBIT STREET",cat:"Street",price:179,old:0,rating:4.5,reviews:2210,badge:"",stock:52,variant:"street",desc:"Chunky-soled everyday statement piece. Maximal cushion, maximal attitude, minimal effort.",specs:["Chunky OrbitFoam midsole","Padded street collar","Recycled LunarCycle upper","All-day comfort insole","Weight: 284g (US 9)"],sizes:[7,8,9,10,11,12,13],colors:[{name:"Bone",main:"#E8E0C8",accent:"#17C3B2"},{name:"Acid Lime",main:"#C8FF2E",accent:"#141310"},{name:"Solar Orange",main:"#FF5A1F",accent:"#F3EFE3"}]},
{id:9,name:"TITAN COURT PRO",cat:"Court",price:269,old:310,rating:4.8,reviews:1104,badge:"HOT",stock:16,variant:"court",desc:"Pro court weapon with titanium heel plate and lateral lockdown that bites on hard cuts.",specs:["Titanium heel plate","Lateral lockdown cables","Zero-G herringbone tread","Tournament legal 2047 edition","Weight: 236g (US 9)"],sizes:[8,9,10,11,12],colors:[{name:"Acid Lime",main:"#C8FF2E",accent:"#FF5A1F"},{name:"Court White",main:"#F3EFE3",accent:"#141310"},{name:"Arctic Teal",main:"#17C3B2",accent:"#FF5A1F"}]},
{id:10,name:"STORM SHIELD BOOT",cat:"Boots",price:349,old:399,rating:4.7,reviews:688,badge:"NEW",stock:14,variant:"boot",desc:"Storm-proof concept boot with sealed holo-laces and a shaft that adapts to shin and snow alike.",specs:["Sealed holographic laces","ClimaAdapt thermal shaft","StormShield waterproof shell","Reflective trail markers","Weight: 428g (US 9)"],sizes:[7,9,10,11,12,13],colors:[{name:"Ink Black",main:"#2B2B26",accent:"#C8FF2E"},{name:"Trail Tan",main:"#C89B6A",accent:"#FF5A1F"},{name:"Arctic Teal",main:"#17C3B2",accent:"#141310"}]},
{id:11,name:"VELOCITY MIRAGE",cat:"Runners",price:309,old:0,rating:4.9,reviews:987,badge:"",stock:21,variant:"runner",desc:"Carbon-plated mirage racer. The upper shimmers iridescent at speed. PRs have been reported.",specs:["Full-length carbon plate","Mirage iridescent knit","96% fit-accuracy AutoLace","Race-day legal in 2047","Weight: 192g (US 9)"],sizes:[7,8,9,10,11,12],colors:[{name:"Arctic Teal",main:"#17C3B2",accent:"#FF5A1F"},{name:"Solar Orange",main:"#FF5A1F",accent:"#C8FF2E"},{name:"Acid Lime",main:"#C8FF2E",accent:"#141310"}]},
{id:12,name:"PRISM HOLO STREET",cat:"Street",price:239,old:0,rating:4.6,reviews:1730,badge:"NEW",stock:33,variant:"street",desc:"Holographic lace system that projects a soft prism halo. Streetwear meets light show.",specs:["Holographic projection laces","Prism-reflective knit","Chunky street midsole","App-controlled glow modes","Weight: 262g (US 9)"],sizes:[7,8,9,10,11,12,13],colors:[{name:"Solar Orange",main:"#FF5A1F",accent:"#17C3B2"},{name:"Bone",main:"#F3EFE3",accent:"#FF5A1F"},{name:"Acid Lime",main:"#C8FF2E",accent:"#141310"}]},
{id:13,name:"GRAVITY-9 CONCEPT",cat:"Concept",price:599,old:699,rating:5.0,reviews:412,badge:"LIMITED",stock:4,variant:"concept",desc:"The Gravity-9 drop. Fully levitating, numbered edition of 300. Anti-grav pods tuned by hand in Neo-Kyoto.",specs:["Hand-tuned anti-grav pods","Numbered edition of 300","MoodReactive signature upper","Priority Drop 048 access","Weight: 185g (US 9)"],sizes:[9,10,11],colors:[{name:"Acid Lime",main:"#C8FF2E",accent:"#FF5A1F"},{name:"Ghost White",main:"#F3EFE3",accent:"#17C3B2"},{name:"Solar Orange",main:"#FF5A1F",accent:"#141310"}]},
{id:14,name:"EVERYDAY ORBITAL",cat:"Runners",price:159,old:189,rating:4.4,reviews:4215,badge:"",stock:64,variant:"runner",desc:"Your daily driver from 2047. Comfortable out of the box, AI-fit, and kind to your wallet and the Moon.",specs:["Everyday OrbitFoam cushion","AI-fit size recommendation","Recycled LunarCycle knit","Machine washable in 2047","Weight: 231g (US 9)"],sizes:[7,8,9,10,11,12,13],colors:[{name:"Bone",main:"#E8E0C8",accent:"#C8FF2E"},{name:"Arctic Teal",main:"#17C3B2",accent:"#F3EFE3"},{name:"Acid Lime",main:"#C8FF2E",accent:"#FF5A1F"}]}
]);
var CATS=["All","Runners","Street","Court","Boots","Concept"];
var SIZES=[7,8,9,10,11,12,13];
function money(n){return "$"+n.toLocaleString("en-US");}
function stars(r){var f=Math.round(r);var s="";for(var i=0;i<5;i++){s+=(i<f?"★":"☆");}return s;}
function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;");}
function shoeSVG(p,c){
  var main=c.main,acc=c.accent,ink="#141310";
  var upper="",sole="",detail="";
  if(p.variant==="runner"){
    upper='<path d="M28 128 C28 102 66 94 118 86 C165 79 205 58 258 60 C292 61 314 88 317 116 L317 130 L28 130 Z" fill="'+main+'" stroke="'+ink+'" stroke-width="4" stroke-linejoin="round"/>';
    sole='<path d="M28 130 L317 130 L317 148 C317 159 308 164 292 164 L58 164 C40 164 28 152 28 130 Z" fill="'+ink+'"/>';
    detail='<path d="M62 118 C130 100 205 84 288 98" fill="none" stroke="'+acc+'" stroke-width="11" stroke-linecap="round"/><path d="M150 84 L138 104 M176 76 L164 97 M202 68 L191 88" stroke="#fff" stroke-width="5" stroke-linecap="round"/><circle cx="52" cy="104" r="10" fill="'+acc+'" stroke="'+ink+'" stroke-width="3"/>';
  }else if(p.variant==="street"){
    upper='<path d="M38 132 C38 86 78 62 128 60 C185 58 225 68 272 84 C300 93 316 108 317 130 L38 130 Z" fill="'+main+'" stroke="'+ink+'" stroke-width="4" stroke-linejoin="round"/>';
    sole='<path d="M38 130 L317 130 L313 158 L285 150 L258 163 L198 152 L148 164 L94 152 L60 163 L38 150 Z" fill="'+ink+'"/><path d="M55 146 L300 146" stroke="'+acc+'" stroke-width="6"/>';
    detail='<path d="M70 120 C140 102 220 96 295 116" fill="none" stroke="'+acc+'" stroke-width="12" stroke-linecap="round"/><path d="M140 74 L128 98 M168 71 L157 96 M196 74 L186 98" stroke="#fff" stroke-width="5" stroke-linecap="round"/><circle cx="250" cy="96" r="11" fill="#fff" stroke="'+ink+'" stroke-width="3"/>';
  }else if(p.variant==="boot"){
    upper='<path d="M42 154 L42 50 C42 36 58 30 84 30 L112 30 C126 30 134 40 134 60 L134 88 C175 94 230 100 275 112 C302 119 317 130 318 149 L318 154 Z" fill="'+main+'" stroke="'+ink+'" stroke-width="4" stroke-linejoin="round"/>';
    sole='<path d="M42 154 L318 154 L318 168 C318 177 310 181 294 181 L62 181 C49 181 42 170 42 154 Z" fill="'+ink+'"/>';
    detail='<rect x="42" y="52" width="92" height="18" fill="'+acc+'" stroke="'+ink+'" stroke-width="3"/><circle cx="62" cy="92" r="5" fill="#fff" stroke="'+ink+'" stroke-width="2"/><circle cx="62" cy="112" r="5" fill="#fff" stroke="'+ink+'" stroke-width="2"/><circle cx="88" cy="96" r="5" fill="#fff" stroke="'+ink+'" stroke-width="2"/><circle cx="88" cy="116" r="5" fill="#fff" stroke="'+ink+'" stroke-width="2"/><path d="M150 120 C210 108 270 118 305 136" fill="none" stroke="'+acc+'" stroke-width="9" stroke-linecap="round"/>';
  }else if(p.variant==="court"){
    upper='<path d="M30 124 C30 98 70 88 122 82 C170 76 210 66 255 72 C290 76 314 94 316 118 L316 126 L30 126 Z" fill="'+main+'" stroke="'+ink+'" stroke-width="4" stroke-linejoin="round"/>';
    sole='<path d="M30 126 L316 126 L316 140 C316 149 308 153 292 153 L56 153 C40 153 30 142 30 126 Z" fill="'+ink+'"/><path d="M110 144 L230 144" stroke="'+acc+'" stroke-width="5" stroke-linecap="round"/>';
    detail='<path d="M80 108 C140 92 220 84 292 104" fill="none" stroke="'+acc+'" stroke-width="10" stroke-linecap="round"/><path d="M150 80 L140 100 M178 74 L169 95 M206 70 L198 90" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M52 96 L52 120" stroke="'+ink+'" stroke-width="5"/>';
  }else{
    upper='<path d="M35 122 C40 96 85 82 140 74 C195 66 240 48 285 54 C308 57 320 78 320 104 L320 118 L35 118 Z" fill="'+main+'" stroke="'+ink+'" stroke-width="4" stroke-linejoin="round"/>';
    sole='<ellipse cx="178" cy="164" rx="135" ry="13" fill="'+ink+'" opacity="0.22"/><path d="M48 134 L310 134 L298 150 L64 150 Z" fill="'+ink+'"/><circle cx="95" cy="158" r="9" fill="'+acc+'" stroke="'+ink+'" stroke-width="3"/><circle cx="180" cy="161" r="10" fill="'+acc+'" stroke="'+ink+'" stroke-width="3"/><circle cx="265" cy="158" r="9" fill="'+acc+'" stroke="'+ink+'" stroke-width="3"/>';
    detail='<path d="M70 108 C140 90 230 76 300 94" fill="none" stroke="'+acc+'" stroke-width="11" stroke-linecap="round"/><path d="M150 78 L140 98 M178 70 L169 91 M206 64 L198 84" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M95 150 L85 162 M180 152 L180 166 M265 150 L275 162" stroke="'+acc+'" stroke-width="4" stroke-linecap="round"/>';
  }
  return '<svg viewBox="0 0 340 190" role="img" aria-label="'+esc(p.name)+' shoe illustration" xmlns="http://www.w3.org/2000/svg">'+upper+sole+detail+'</svg>';
}
var state={cat:"All",sort:"featured",search:"",size:"",heroId:2,heroColor:0};
var cart=[];var wishlist=[];
try{cart=JSON.parse(localStorage.getItem("orbitstride_cart_v1")||"[]");}catch(e){cart=[];}
try{wishlist=JSON.parse(localStorage.getItem("orbitstride_wishlist_v1")||"[]");}catch(e){wishlist=[];}
function saveCart(){try{localStorage.setItem("orbitstride_cart_v1",JSON.stringify(cart));}catch(e){}}
function saveWish(){try{localStorage.setItem("orbitstride_wishlist_v1",JSON.stringify(wishlist));}catch(e){}}
function byId(id){for(var i=0;i<PRODUCTS.length;i++){if(PRODUCTS[i].id===id)return PRODUCTS[i];}return PRODUCTS[0];}
function wishHas(id){return wishlist.indexOf(id)>-1;}
function cartCountTotal(){var n=0;for(var i=0;i<cart.length;i++)n+=cart[i].qty;return n;}
function cartSubtotal(){var s=0;for(var i=0;i<cart.length;i++)s+=byId(cart[i].id).price*cart[i].qty;return s;}
function toast(msg){
  var box=document.getElementById("toasts");var t=document.createElement("div");t.className="toast";t.textContent=msg;box.appendChild(t);
  setTimeout(function(){t.classList.add("out");setTimeout(function(){t.remove();},350);},3200);
}
function updateCounts(){
  document.getElementById("cartCount").textContent=cartCountTotal();
  document.getElementById("wishlistCount").textContent=wishlist.length;
  document.getElementById("drawerCount").textContent=cartCountTotal()?"("+cartCountTotal()+")":"";
}
/* HERO */
function renderHero(){
  var p=byId(state.heroId);var c=p.colors[state.heroColor%p.colors.length];
  document.getElementById("heroShoe").innerHTML=shoeSVG(p,c);
  document.getElementById("heroShoeName").textContent=p.name+" · "+p.cat+" · "+money(p.price);
  document.getElementById("heroMoodChip").textContent="feeling: "+c.name.toLowerCase();
  var thumbs=document.getElementById("heroThumbs");thumbs.innerHTML="";
  [2,1,11,13].forEach(function(id){
    var hp=byId(id);var b=document.createElement("button");b.className="hero-thumb"+(id===state.heroId?" active":"");
    b.setAttribute("aria-label","Feature "+hp.name+" in hero");b.innerHTML=shoeSVG(hp,hp.colors[0]);
    b.addEventListener("click",function(){setHero(id);toast(hp.name+" is now your hero shoe.");});
    thumbs.appendChild(b);
  });
}
function setHero(id){state.heroId=id;state.heroColor=0;renderHero();document.querySelectorAll(".hero-dot").forEach(function(d,i){d.classList.toggle("active",i===0);});}
document.querySelectorAll(".hero-dot").forEach(function(d){
  d.addEventListener("click",function(){
    state.heroColor=parseInt(d.getAttribute("data-hero-color"),10);
    document.querySelectorAll(".hero-dot").forEach(function(x){x.classList.remove("active");});d.classList.add("active");renderHero();
  });
});
var tiltEl=document.getElementById("heroTilt"),stageEl=document.getElementById("heroStage");
stageEl.addEventListener("mousemove",function(e){
  var r=stageEl.getBoundingClientRect();var x=(e.clientX-r.left)/r.width-.5;var y=(e.clientY-r.top)/r.height-.5;
  tiltEl.style.transform="rotateY("+(x*22)+"deg) rotateX("+(-y*16)+"deg) scale(1.03)";
});
stageEl.addEventListener("mouseleave",function(){tiltEl.style.transform="";});
/* particles */
(function(){
  var host=document.getElementById("heroParticles");
  for(var i=0;i<26;i++){var s=document.createElement("span");s.className="particle";var sz=3+Math.random()*5;
    s.style.width=sz+"px";s.style.height=sz+"px";s.style.left=(Math.random()*96)+"%";s.style.top=(30+Math.random()*65)+"%";
    s.style.animationDuration=(3+Math.random()*5)+"s";s.style.animationDelay=(-Math.random()*5)+"s";
    if(i%5===0)s.style.background="#FF5A1F";host.appendChild(s);}
})();
/* ticker */
var TICKER=["Yuki in Neo-Kyoto just grabbed the LEVITRON GHOST — size 9","Marcus in Berlin just ordered COURT ZERO-G — size 11","Someone in Reykjavik is rocking CLIMAFLEX boots right now","A runner in Nairobi just set a PB in VELOCITY MIRAGE","Priya in Toronto just added STORM SHIELD to her cart","Leo in Lisbon just laced up AEROLACE X1 in 0.3 seconds"];
var tickIdx=0;
setInterval(function(){
  tickIdx=(tickIdx+1)%TICKER.length;
  var el=document.getElementById("tickerText");el.style.animation="none";void el.offsetWidth;el.style.animation="";
  el.textContent=TICKER[tickIdx];
  var p=PRODUCTS[Math.floor(Math.random()*PRODUCTS.length)];
  document.getElementById("tickerStock").textContent=p.name+" · "+p.stock+" left";
},4200);
/* countdown to next Sunday-ish fixed offset stable per load: target = now + 4d 11h... stored */
var dropTarget=0;
try{dropTarget=parseInt(localStorage.getItem("orbitstride_drop")||"0",10);}catch(e){}
if(!dropTarget||dropTarget<Date.now()){dropTarget=Date.now()+((4*24+11)*3600+42*60)*1000;try{localStorage.setItem("orbitstride_drop",String(dropTarget));}catch(e){}}
function tickCountdown(){
  var diff=Math.max(0,dropTarget-Date.now());
  var d=Math.floor(diff/86400000),h=Math.floor(diff/3600000)%24,m=Math.floor(diff/60000)%60,s=Math.floor(diff/1000)%60;
  function pad(n){return (n<10?"0":"")+n;}
  document.getElementById("cdD").textContent=pad(d);document.getElementById("cdH").textContent=pad(h);
  document.getElementById("cdM").textContent=pad(m);document.getElementById("cdS").textContent=pad(s);
}
setInterval(tickCountdown,1000);tickCountdown();
/* drops row */
function renderDrops(){
  var host=document.getElementById("dropGrid");host.innerHTML="";
  var picks=[byId(13),byId(2),byId(3)];
  var labels=["Drop 048 · 300 pairs","Levitation flagship","Colour that reads you"];
  picks.forEach(function(p,i){
    var card=document.createElement("article");card.className="drop-card";
    card.innerHTML='<div class="drop-visual">'+(p.badge?'<span class="badge '+p.badge+'">'+p.badge+'</span>':"")+shoeSVG(p,p.colors[0])+'</div><div class="drop-body"><p class="card-cat">'+labels[i]+'</p><h3>'+esc(p.name)+'</h3><p>'+esc(p.desc)+'</p><div class="drop-meta"><span class="price">'+(p.old?'<s>'+money(p.old)+'</s>':"")+money(p.price)+'</span><span>'+p.stock+' left</span></div><div class="card-actions"><button class="btn btn-lime" data-drop-view="'+p.id+'">Quick view</button><button class="btn btn-ghost" data-drop-add="'+p.id+'">Add size 9</button></div></div>';
    host.appendChild(card);
  });
  host.querySelectorAll("[data-drop-view]").forEach(function(b){b.addEventListener("click",function(){openQuickView(parseInt(b.getAttribute("data-drop-view"),10));});});
  host.querySelectorAll("[data-drop-add]").forEach(function(b){b.addEventListener("click",function(){addToCart(parseInt(b.getAttribute("data-drop-add"),10),9,1,0);});});
}
/* SHOP */
function filteredProducts(){
  var list=PRODUCTS.slice();
  if(state.cat!=="All")list=list.filter(function(p){return p.cat===state.cat;});
  if(state.size)list=list.filter(function(p){return p.sizes.indexOf(parseInt(state.size,10))>-1;});
  if(state.search){var q=state.search.toLowerCase();list=list.filter(function(p){return (p.name+" "+p.cat+" "+p.desc+" "+p.specs.join(" ")).toLowerCase().indexOf(q)>-1;});}
  if(state.sort==="price-low")list.sort(function(a,b){return a.price-b.price;});
  if(state.sort==="price-high")list.sort(function(a,b){return b.price-a.price;});
  if(state.sort==="rating")list.sort(function(a,b){return b.rating-a.rating;});
  return list;
}
function renderChips(){
  var host=document.getElementById("categoryChips");host.innerHTML="";
  CATS.forEach(function(c){
    var b=document.createElement("button");b.className="filter-chip"+(state.cat===c?" active":"");b.textContent=c;b.setAttribute("aria-pressed",state.cat===c?"true":"false");
    b.addEventListener("click",function(){state.cat=c;renderChips();renderShop();});
    host.appendChild(b);
  });
}
function filterShop(cat){state.cat=cat;renderChips();renderShop();document.getElementById("shop").scrollIntoView({behavior:"smooth"});}
function renderShop(){
  var list=filteredProducts();var grid=document.getElementById("productGrid");grid.innerHTML="";
  document.getElementById("resultsCount").textContent="Showing "+list.length+" of "+PRODUCTS.length+" shoes";
  document.getElementById("emptyState").hidden=list.length>0;
  list.forEach(function(p){
    var card=document.createElement("article");card.className="product-card";card.setAttribute("aria-label",p.name);
    var sw="";p.colors.forEach(function(c){sw+='<span class="swatch" style="background:'+c.main+'" title="'+esc(c.name)+'"></span>';});
    card.innerHTML='<div class="card-visual">'+(p.badge?'<span class="badge '+p.badge+'">'+p.badge+'</span>':"")+'<button class="wish-btn'+(wishHas(p.id)?" active":"")+'" data-wish="'+p.id+'" aria-label="Toggle '+esc(p.name)+' in wishlist" aria-pressed="'+wishHas(p.id)+'">'+(wishHas(p.id)?"❤":"♥")+'</button>'+shoeSVG(p,p.colors[0])+'<span class="stock-pill'+(p.stock<=8?" low":"")+'">'+p.stock+' in stock</span></div>'
      +'<div class="card-body"><p class="card-cat">'+p.cat+'</p><h3>'+esc(p.name)+'</h3><p class="stars">'+stars(p.rating)+' <b>'+p.rating.toFixed(1)+' ('+p.reviews.toLocaleString()+')</b></p><p class="card-desc">'+esc(p.desc)+'</p><div class="swatch-row" aria-label="Available colours">'+sw+'</div><div class="card-foot"><span class="price">'+(p.old?'<s>'+money(p.old)+'</s>':"")+money(p.price)+'</span></div><div class="card-actions"><button class="btn btn-lime" data-view="'+p.id+'">Quick view</button><button class="btn btn-ink" data-add="'+p.id+'">Add · size 9</button></div></div>';
    grid.appendChild(card);
  });
  grid.querySelectorAll("[data-view]").forEach(function(b){b.addEventListener("click",function(){openQuickView(parseInt(b.getAttribute("data-view"),10));});});
  grid.querySelectorAll("[data-add]").forEach(function(b){b.addEventListener("click",function(){addToCart(parseInt(b.getAttribute("data-add"),10),9,1,0);});});
  grid.querySelectorAll("[data-wish]").forEach(function(b){b.addEventListener("click",function(){toggleWishlist(parseInt(b.getAttribute("data-wish"),10));});});
}
document.getElementById("searchInput").addEventListener("input",function(e){state.search=e.target.value.trim();renderShop();});
document.getElementById("sortSelect").addEventListener("change",function(e){state.sort=e.target.value;renderShop();});
document.getElementById("sizeFilter").addEventListener("change",function(e){state.size=e.target.value;renderShop();});
document.getElementById("clearFiltersBtn").addEventListener("click",function(){state.cat="All";state.search="";state.size="";state.sort="featured";document.getElementById("searchInput").value="";document.getElementById("sizeFilter").value="";document.getElementById("sortSelect").value="featured";renderChips();renderShop();});
document.getElementById("navSearchBtn").addEventListener("click",function(){document.getElementById("shop").scrollIntoView({behavior:"smooth"});setTimeout(function(){document.getElementById("searchInput").focus();},450);});
document.querySelectorAll("[data-filter-link]").forEach(function(a){a.addEventListener("click",function(){filterShop(a.getAttribute("data-filter-link"));});});
function toggleWishlist(id){
  var i=wishlist.indexOf(id);var p=byId(id);
  if(i>-1){wishlist.splice(i,1);toast(p.name+" removed from wishlist.");novaReact("sad",p.name+" removed from wishlist. I will keep dreaming about it for you.");}
  else{wishlist.push(id);toast("❤ "+p.name+" saved to wishlist.");novaReact("happy","Ooh, "+p.name+"! Excellent taste. It is saved with a little heart from me.");}
  saveWish();updateCounts();renderShop();syncQuickWish();
}
/* CART */
function addToCart(id,size,qty,colorIdx){
  var p=byId(id);size=size||9;qty=qty||1;colorIdx=colorIdx||0;
  if(p.sizes.indexOf(size)===-1){size=p.sizes[0];}
  var found=null;
  for(var i=0;i<cart.length;i++){if(cart[i].id===id&&cart[i].size===size&&cart[i].color===colorIdx)found=cart[i];}
  if(found)found.qty=Math.min(9,found.qty+qty);else cart.push({id:id,size:size,qty:qty,color:colorIdx});
  saveCart();updateCounts();renderCart();
  toast("Added "+p.name+" (US "+size+") to cart.");
  novaReact("excited","Yes! "+p.name+" in US "+size+" is in your cart. Great feet, incoming. Want me to find matching socks from 2048?");
  bumpCart();
}
function bumpCart(){var b=document.getElementById("cartCount");b.style.transform="scale(1.5)";setTimeout(function(){b.style.transform="";},250);}
function renderCart(){
  var host=document.getElementById("cartItems");host.innerHTML="";
  if(!cart.length){host.innerHTML='<div class="cart-empty"><p style="font-size:2rem;margin:0">🛒</p><p>Your cart is floating empty.<br>Add something levitating.</p><button class="btn btn-lime btn-sm">Browse shoes</button></div>';var _bb=host.querySelector('.cart-empty .btn');if(_bb)_bb.addEventListener('click',function(){closeCart();document.getElementById('shop').scrollIntoView({behavior:'smooth'});});}
  cart.forEach(function(item,idx){
    var p=byId(item.id);var c=p.colors[item.color%p.colors.length];
    var row=document.createElement("div");row.className="cart-item";
    row.innerHTML='<div class="mini-shoe">'+shoeSVG(p,c)+'</div><div class="cart-item-info"><strong>'+esc(p.name)+'</strong><small>US '+item.size+' · '+esc(c.name)+' · '+money(p.price)+'</small><div class="qty-row"><button class="qty-btn" data-dec="'+idx+'" aria-label="Decrease quantity">−</button><input type="number" min="1" max="9" value="'+item.qty+'" data-qty="'+idx+'" aria-label="Quantity for '+esc(p.name)+'"><button class="qty-btn" data-inc="'+idx+'" aria-label="Increase quantity">+</button><button class="remove-btn" data-rem="'+idx+'">Remove</button></div></div><strong>'+money(p.price*item.qty)+'</strong>';
    host.appendChild(row);
  });
  host.querySelectorAll("[data-inc]").forEach(function(b){b.addEventListener("click",function(){var i=parseInt(b.getAttribute("data-inc"),10);cart[i].qty=Math.min(9,cart[i].qty+1);saveCart();updateCounts();renderCart();});});
  host.querySelectorAll("[data-dec]").forEach(function(b){b.addEventListener("click",function(){var i=parseInt(b.getAttribute("data-dec"),10);cart[i].qty-=1;if(cart[i].qty<=0)cart.splice(i,1);saveCart();updateCounts();renderCart();});});
  host.querySelectorAll("[data-qty]").forEach(function(inp){inp.addEventListener("change",function(){var i=parseInt(inp.getAttribute("data-qty"),10);var v=parseInt(inp.value,10);if(isNaN(v)||v<1){cart.splice(i,1);}else{cart[i].qty=Math.min(9,v);}saveCart();updateCounts();renderCart();});});
  host.querySelectorAll("[data-rem]").forEach(function(b){b.addEventListener("click",function(){var i=parseInt(b.getAttribute("data-rem"),10);var nm=byId(cart[i].id).name;cart.splice(i,1);saveCart();updateCounts();renderCart();toast(nm+" removed from cart.");});});
  var sub=cartSubtotal();
  document.getElementById("cartSubtotal").textContent=money(sub);
  var pct=Math.min(100,Math.round(sub/120*100));
  document.getElementById("shipBarFill").style.width=pct+"%";
  document.getElementById("shipMsg").textContent=sub>=120?"🎉 Free shipping unlocked!":(sub>0?"Add "+money(120-sub)+" more for FREE shipping":"Free shipping over $120");
}
function openCart(){document.getElementById("cartDrawer").classList.add("open");document.getElementById("cartDrawer").setAttribute("aria-hidden","false");document.getElementById("overlay").hidden=false;renderCart();}
function closeCart(){document.getElementById("cartDrawer").classList.remove("open");document.getElementById("cartDrawer").setAttribute("aria-hidden","true");document.getElementById("overlay").hidden=true;}
document.getElementById("cartBtn").addEventListener("click",openCart);
document.getElementById("closeCartBtn").addEventListener("click",closeCart);
document.getElementById("continueBtn").addEventListener("click",closeCart);
document.getElementById("overlay").addEventListener("click",closeCart);
document.getElementById("wishlistBtn").addEventListener("click",function(){
  if(!wishlist.length){toast("Wishlist is empty — tap a heart on any shoe.");return;}
  var p=byId(wishlist[wishlist.length-1]);openQuickView(p.id);toast("Your wishlist star: "+p.name);
});
/* QUICK VIEW */
var qv={id:null,color:0,size:null};
function syncQuickWish(){var b=document.getElementById("qvWishBtn");if(qv.id!=null)b.textContent=(wishHas(qv.id)?"❤ Wishlisted":"♥ Wishlist");}
function renderQuick(){
  var p=byId(qv.id);var c=p.colors[qv.color];
  document.getElementById("qvShoe").innerHTML=shoeSVG(p,c);
  document.getElementById("qvBadge").className="badge "+(p.badge||"");document.getElementById("qvBadge").textContent=p.badge||"";
  document.getElementById("qvBadge").style.display=p.badge?"":"none";
  document.getElementById("qvCat").textContent=p.cat+" · ORBITSTRIDE 2047";
  document.getElementById("qvName").textContent=p.name;
  document.getElementById("qvRating").innerHTML='<span class="stars">'+stars(p.rating)+' <b>'+p.rating.toFixed(1)+' · '+p.reviews.toLocaleString()+' reviews</b></span>';
  document.getElementById("qvDesc").textContent=p.desc;
  document.getElementById("qvColorName").textContent=c.name;
  document.getElementById("qvPrice").textContent=money(p.price);
  var st=document.getElementById("qvStock");st.textContent=p.stock<=8?("Hurry — only "+p.stock+" left!"):p.stock+" in stock, ships in 24h";
  st.className="qv-stock"+(p.stock<=8?" low":"");
  var sw=document.getElementById("qvSwatches");sw.innerHTML="";
  p.colors.forEach(function(col,i){
    var b=document.createElement("button");b.className="swatch-btn"+(i===qv.color?" active":"");b.style.background=col.main;
    b.setAttribute("aria-label","Colour "+col.name);b.title=col.name;
    b.addEventListener("click",function(){qv.color=i;renderQuick();});
    sw.appendChild(b);
  });
  var sg=document.getElementById("qvSizes");sg.innerHTML="";
  SIZES.forEach(function(s){
    var avail=p.sizes.indexOf(s)>-1;var b=document.createElement("button");b.className="size-btn"+(qv.size===s?" active":"");b.textContent=s;
    b.disabled=!avail;b.setAttribute("aria-label","Size "+s+(avail?"":" unavailable"));
    b.addEventListener("click",function(){qv.size=s;document.getElementById("qvSizeMsg").textContent="";renderQuick();});
    sg.appendChild(b);
  });
  var sp=document.getElementById("qvSpecs");sp.innerHTML="";
  p.specs.forEach(function(x){var li=document.createElement("li");li.textContent=x;sp.appendChild(li);});
  syncQuickWish();
}
function openQuickView(id){qv={id:id,color:0,size:null};document.getElementById("qvQty").value=1;document.getElementById("qvSizeMsg").textContent="";renderQuick();document.getElementById("quickViewWrap").hidden=false;setTimeout(function(){document.getElementById("qvClose").focus();},50);}
function closeQuickView(){document.getElementById("quickViewWrap").hidden=true;}
document.getElementById("qvClose").addEventListener("click",closeQuickView);
document.getElementById("quickViewWrap").addEventListener("click",function(e){if(e.target===this)closeQuickView();});
document.getElementById("qvWishBtn").addEventListener("click",function(){if(qv.id!=null)toggleWishlist(qv.id);});
document.getElementById("qvAddBtn").addEventListener("click",function(){
  if(!qv.size){document.getElementById("qvSizeMsg").textContent="Please pick a size first — Nova insists (she is usually right).";novaReact("thinking","Psst — pick a size and I will add it instantly. No guessing games!");return;}
  var qty=Math.max(1,Math.min(9,parseInt(document.getElementById("qvQty").value,10)||1));
  addToCart(qv.id,qv.size,qty,qv.color);closeQuickView();openCart();
});
/* CHECKOUT */
function openCheckout(){
  if(!cart.length){toast("Your cart is empty — add a shoe first.");return;}
  closeCart();
  document.getElementById("checkoutFormBox").hidden=false;document.getElementById("orderConfirmBox").hidden=true;
  var sub=cartSubtotal();var ship=sub>=120?0:9;
  var lines="";cart.forEach(function(it){var p=byId(it.id);lines+="<div>"+esc(p.name)+" (US "+it.size+") x"+it.qty+" — <b>"+money(p.price*it.qty)+"</b></div>";});
  document.getElementById("coSummary").innerHTML=lines+"<hr><div>Shipping: <b>"+(ship===0?"FREE":money(ship))+"</b></div><div><strong>Total: "+money(sub+ship)+"</strong></div>";
  document.getElementById("checkoutWrap").hidden=false;
}
function closeCheckout(){document.getElementById("checkoutWrap").hidden=true;}
document.getElementById("checkoutBtn").addEventListener("click",openCheckout);
document.getElementById("coClose").addEventListener("click",closeCheckout);
document.getElementById("checkoutWrap").addEventListener("click",function(e){if(e.target===this)closeCheckout();});
document.getElementById("confirmDoneBtn").addEventListener("click",closeCheckout);
document.getElementById("checkoutForm").addEventListener("submit",function(e){
  e.preventDefault();
  var name=document.getElementById("coName").value.trim();
  var email=document.getElementById("coEmail").value.trim();
  var addr=document.getElementById("coAddress").value.trim();
  var card=document.getElementById("coCard").value.replace(/s/g,"");
  var cvc=document.getElementById("coCvc").value.trim();
  var msg=document.getElementById("coMsg");msg.className="form-msg err";
  if(name.length<2){msg.textContent="Please enter your name.";return;}
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){msg.textContent="Please enter a valid email.";return;}
  if(addr.length<6){msg.textContent="Please enter your delivery address.";return;}
  if(!/^\d{12,19}$/.test(card)){msg.textContent="Demo card: enter 12-19 digits (try 4242424242424242).";return;}
  if(!/^\d{3,4}$/.test(cvc)){msg.textContent="Please enter a 3-4 digit CVC.";return;}
  var btn=document.getElementById("payBtn");btn.textContent="Processing in 2047...";btn.disabled=true;
  var sub=cartSubtotal();var ship=sub>=120?0:9;var total=sub+ship;var count=cartCountTotal();
  setTimeout(function(){
    var num="OS-2047-"+Math.floor(100000+Math.random()*899999);
    document.getElementById("orderNumber").textContent=num;
    document.getElementById("orderDetail").textContent="Hi "+name.split(" ")[0]+"! "+count+" item(s), "+money(total)+" (demo). Confirmation sent to "+email+". Arriving by hover-drone in 2 days.";
    document.getElementById("checkoutFormBox").hidden=true;document.getElementById("orderConfirmBox").hidden=false;
    cart=[];saveCart();updateCounts();renderCart();
    btn.textContent="Pay securely (demo)";btn.disabled=false;
    toast("Order "+num+" confirmed! Thank you.");
    novaReact("excited","ORDER CONFIRMED! I did a little robot happy-dance. Order "+num+" is being laced by robots right now!");
  },900);
});
/* newsletter */
document.getElementById("newsletterForm").addEventListener("submit",function(e){
  e.preventDefault();var inp=document.getElementById("newsletterEmail");var msg=document.getElementById("newsletterMsg");var v=inp.value.trim();
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)){msg.className="form-msg err";msg.textContent="Hmm, that email looks off. Try again?";inp.focus();return;}
  msg.className="form-msg ok";msg.textContent="🎉 You are on the list! Drop 048 news incoming to "+v;inp.value="";
  toast("Subscribed! Welcome to the future.");novaReact("happy","Subscribed! I will personally whisper Drop 048 secrets in your ear first.");
});
/* NOVA AGENT */
var novaLastId=2;var novaQuiz={step:0,budget:9999,activity:""};
var panelOpen=false;var greeted=false;
function setMood(m){
  var fab=document.getElementById("novaFab");var mini=document.getElementById("novaMini");
  fab.classList.remove("mood-happy","mood-excited","mood-thinking");fab.classList.add("mood-"+m);
  mini.classList.remove("mood-happy","mood-excited","mood-thinking");mini.classList.add("mood-"+m);
}
function nowTime(){return new Date().toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"});}
function novaReact(mood,text){
  setMood(mood);
  if(panelOpen){setTimeout(function(){novaSay(text);},350);}
  else{
    var b=document.getElementById("novaBubble");document.getElementById("novaBubbleText").textContent=text;
    b.hidden=false;clearTimeout(b._t);b._t=setTimeout(function(){b.hidden=true;},7000);
  }
}
function scrollMsgs(){var m=document.getElementById("novaMessages");m.scrollTop=m.scrollHeight;}
function addUserMsg(text){
  var host=document.getElementById("novaMessages");var d=document.createElement("div");d.className="msg user";
  d.textContent=text;var t=document.createElement("span");t.className="msg-time";t.textContent=nowTime();d.appendChild(t);
  host.appendChild(d);scrollMsgs();
}
function novaSay(html,after){
  var host=document.getElementById("novaMessages");
  var ty=document.createElement("div");ty.className="msg nova typing";ty.setAttribute("aria-label","Nova is typing");ty.innerHTML="<span></span><span></span><span></span>";
  host.appendChild(ty);scrollMsgs();setMood("thinking");
  setTimeout(function(){
    ty.remove();setMood("happy");
    var d=document.createElement("div");d.className="msg nova";
    var body=document.createElement("span");body.innerHTML=html;d.appendChild(body);
    var t=document.createElement("span");t.className="msg-time";t.textContent="Nova · "+nowTime();d.appendChild(t);
    host.appendChild(d);scrollMsgs();
    if(after)after(d);
  },650);
}
function chatCard(parent,p){
  var c=p.colors[0];var size=p.sizes.indexOf(9)>-1?9:p.sizes[0];
  var card=document.createElement("div");card.className="chat-card";
  card.innerHTML='<div class="mini-shoe">'+shoeSVG(p,c)+'</div><div><strong>'+esc(p.name)+'</strong><small>'+p.cat+' · '+money(p.price)+' · '+stars(p.rating)+' '+p.rating.toFixed(1)+'</small><div class="chat-card-actions"><button class="btn btn-ghost" data-act="view">View</button><button class="btn btn-lime" data-act="add">Add US '+size+'</button></div></div>';
  card.querySelector("[data-act=view]").addEventListener("click",function(){openQuickView(p.id);});
  card.querySelector("[data-act=add]").addEventListener("click",function(){addToCart(p.id,size,1,0);novaLastId=p.id;});
  parent.appendChild(card);scrollMsgs();
}
function recommendInChat(list,intro){
  novaLastId=list[0].id;
  novaSay(intro,function(msg){
    list.slice(0,3).forEach(function(p){chatCard(msg,p);});
    var row=document.createElement("div");row.className="chat-actions";
    row.innerHTML='<button class="btn btn-lime">Add '+esc(list[0].name)+' to cart</button><button class="btn btn-ghost">Show all '+list[0].cat+'</button><button class="btn btn-ghost">Surprise me</button>';
    row.children[0].addEventListener("click",function(){var p=list[0];addToCart(p.id,p.sizes.indexOf(9)>-1?9:p.sizes[0],1,0);});
    row.children[1].addEventListener("click",function(){filterShop(list[0].cat);novaSay("Done! I filtered the shop to <b>"+list[0].cat+"</b>. Scroll up and enjoy the view.");});
    row.children[2].addEventListener("click",function(){handleNovaText("surprise me");});
    msg.appendChild(row);scrollMsgs();
  });
}
function topRated(cat,maxPrice){
  var list=PRODUCTS.slice();
  if(cat&&cat!=="All")list=list.filter(function(p){return p.cat===cat;});
  if(maxPrice)list=list.filter(function(p){return p.price<=maxPrice;});
  list.sort(function(a,b){return b.rating-a.rating||a.price-b.price;});
  return list;
}
function openNova(){
  panelOpen=true;document.getElementById("novaPanel").classList.add("open");document.getElementById("novaPanel").setAttribute("aria-hidden","false");
  document.getElementById("novaBubble").hidden=true;setMood("happy");
  if(!greeted){greeted=true;setTimeout(function(){novaSay("Hi hi hi! I am <b>Nova</b>, your shoe-obsessed stylist from 2047. I can recommend shoes, filter the shop, change the hero shoe, add things to your cart, or run a style quiz. What are we hunting today?");},250);}
  setTimeout(function(){document.getElementById("novaText").focus();},300);
}
function closeNova(){panelOpen=false;document.getElementById("novaPanel").classList.remove("open");document.getElementById("novaPanel").setAttribute("aria-hidden","true");setMood("happy");}
document.getElementById("novaFab").addEventListener("click",function(){panelOpen?closeNova():openNova();});
document.getElementById("novaClose").addEventListener("click",closeNova);
document.getElementById("novaBubbleOpen").addEventListener("click",openNova);
document.getElementById("heroMeetNova").addEventListener("click",openNova);
document.getElementById("footerNovaBtn").addEventListener("click",openNova);
function renderChipsNova(){
  var host=document.getElementById("novaChips");host.innerHTML="";
  ["Show me runners","Under $250 please","Surprise me","Style quiz","Take the tour","Shipping info","Change hero shoe","Add last pick to cart"].forEach(function(label){
    var b=document.createElement("button");b.className="chip-btn";b.textContent=label;
    b.addEventListener("click",function(){sendNova(label);});
    host.appendChild(b);
  });
}
function sendNova(text){
  if(!panelOpen)openNova();
  addUserMsg(text);setTimeout(function(){handleNovaText(text);},250);
}
document.getElementById("novaForm").addEventListener("submit",function(e){e.preventDefault();var inp=document.getElementById("novaText");var v=inp.value.trim();if(!v)return;inp.value="";sendNova(v);});
setTimeout(function(){if(!panelOpen&&!greeted){setMood("excited");var b=document.getElementById("novaBubble");document.getElementById("novaBubbleText").textContent="Psst! I am Nova. Need shoes from the future?";b.hidden=false;b._t=setTimeout(function(){b.hidden=true;setMood("happy");},8000);}},3500);
function startTour(){
  var steps=[
    {sel:"#home",msg:"First stop: home base. That hero shoe tilts as you move your mouse — try it!"},
    {sel:"#drops",msg:"Second: the drop zone. Gravity-9 has a live countdown — 300 pairs only."},
    {sel:"#shop",msg:"Third: the shop. Filter by category, sort by price, or search ‘levitating’. I left you in Runners — sneaky, I know."},
    {sel:"#lab",msg:"Fourth: the Lab, where the self-lacing and mood-reactive magic is engineered."},
    {sel:"#reviews",msg:"Last: reviews from real runners across timelines, plus our Drop 048 list. Tour complete — you are officially a time traveller."}
  ];
  filterShop("Runners");
  steps.forEach(function(st,i){
    setTimeout(function(){
      var el=document.querySelector(st.sel);if(el)el.scrollIntoView({behavior:"smooth"});
      novaSay(st.msg);
    },700*i+400);
  });
}
function handleNovaText(raw){
  var t=raw.toLowerCase();
  /* quiz flow takes priority when active */
  if(novaQuiz.step===1){
    var m=t.match(/(\d{2,4})/);novaQuiz.budget=m?parseInt(m[1],10):9999;novaQuiz.step=2;
    novaSay("Budget noted: up to <b>"+money(novaQuiz.budget)+"</b>. Question 2: what’s the mission — running, street flex, court, trails/boots, or wild concept stuff?");
    return;
  }
  if(novaQuiz.step===2){
    var cat="All";
    if(t.indexOf("run")>-1)cat="Runners";else if(t.indexOf("street")>-1||t.indexOf("flex")>-1)cat="Street";
    else if(t.indexOf("court")>-1||t.indexOf("tennis")>-1||t.indexOf("ball")>-1)cat="Court";
    else if(t.indexOf("boot")>-1||t.indexOf("trail")>-1||t.indexOf("winter")>-1||t.indexOf("snow")>-1)cat="Boots";
    else if(t.indexOf("concept")>-1||t.indexOf("levitat")>-1||t.indexOf("wild")>-1)cat="Concept";
    novaQuiz.activity=cat;novaQuiz.step=0;
    var list=topRated(cat,novaQuiz.budget);
    if(!list.length)list=topRated(cat,null);
    filterShop(cat);
    recommendInChat(list,"Quiz complete! For <b>"+cat+"</b> under "+money(novaQuiz.budget)+", my top picks are these beauties:");
    return;
  }
  if(t.indexOf("tour")>-1||t.indexOf("guide")>-1||t.indexOf("show me around")>-1){novaSay("Tour mode: ON. Buckle up, five stops, zero boring bits.");startTour();return;}
  if(t.indexOf("quiz")>-1||t.indexOf("help me choose")>-1||t.indexOf("pick for me")>-1&&t.indexOf("surprise")<0){
    if(t.indexOf("quiz")>-1||t.indexOf("help me choose")>-1){novaQuiz.step=1;novaSay("Style quiz time! Question 1: your budget ceiling? Type a number like <b>250</b> (dollars). Or tap the chips below.");return;}
  }
  if(t.indexOf("shipping")>-1||t.indexOf("delivery")>-1||t.indexOf("ship")>-1){novaSay("Shipping: <b>free over $120</b>, otherwise $9. Hover-drone delivery in 2 days, anywhere on Earth orbit. The progress bar in your cart tracks it live.");return;}
  if(t.indexOf("return")>-1||t.indexOf("exchange")>-1||t.indexOf("refund")>-1){novaSay("Returns are painless: <b>60 days</b>, free return drone, full refund. Wrong size? We swap sizes free, forever. I checked twice.");return;}
  if(t.indexOf("size")>-1||t.indexOf("sizing")>-1||t.indexOf("fit")>-1){recommendInChat([byId(14)],"Sizing tip: our shoes run true to 2047 standard. Between sizes? Size up for runners, down for street. Our AI-fit star is:");return;}
  if(t.indexOf("hero")>-1||t.indexOf("featured shoe")>-1||t.indexOf("change the shoe")>-1){
    var ids=[2,1,11,13];var cur=ids.indexOf(state.heroId);var nxt=ids[(cur+1)%ids.length];
    setHero(nxt);document.getElementById("home").scrollIntoView({behavior:"smooth"});
    novaSay("Ta-da! Hero shoe swapped to <b>"+byId(nxt).name+"</b> ("+money(byId(nxt).price)+"). Scroll up and watch it float. Ask again to cycle to the next one.");return;
  }
  if((t.indexOf("add")>-1||t.indexOf("buy")>-1)&&t.indexOf("cart")>-1||t.indexOf("add it")>-1||t.indexOf("add last")>-1){
    var p=byId(novaLastId);addToCart(p.id,p.sizes.indexOf(9)>-1?9:p.sizes[0],1,0);return;
  }
  if(t.indexOf("checkout")>-1||t.indexOf("my cart")>-1||t.indexOf("open cart")>-1){
    if(!cart.length){novaSay("Your cart is empty and floating. Say ‘surprise me’ and I will fix that instantly.");return;}
    openCart();novaSay("Cart opened! Subtotal <b>"+money(cartSubtotal())+"</b>. Hit Checkout when ready — I will do a happy dance at confirmation. Side note: free shipping kicks in at $120.");return;
  }
  if(t.indexOf("wishlist")>-1){novaSay("You have <b>"+wishlist.length+"</b> shoe(s) wishlisted. Tap the heart on any card to toggle, or the heart in the header to jump to your latest pick.");return;}
  var budgetMatch=t.match(/under\s*\$?\s*(\d+)|below\s*\$?\s*(\d+)|budget\s*\$?\s*(\d+)|less than\s*\$?\s*(\d+)/);
  if(budgetMatch){
    var amt=parseInt(budgetMatch[1]||budgetMatch[2]||budgetMatch[3]||budgetMatch[4],10);
    var list2=topRated("All",amt);
    if(!list2.length){novaSay("Nothing under "+money(amt)+" yet — our cheapest future-bender is the EVERYDAY ORBITAL at $159. That is basically a steal across centuries.");return;}
    recommendInChat(list2,"Under <b>"+money(amt)+"</b> and still from 2047? Easy. My top-rated picks for you:");
    return;
  }
  if(t.indexOf("levitat")>-1||t.indexOf("hover")>-1||t.indexOf("concept")>-1||t.indexOf("gravity")>-1){
    setHero(2);filterShop("Concept");recommendInChat(topRated("Concept",null),"Levitating concept shoes — my favourite category, obviously. I also put the LEVITRON GHOST on the hero for you:");return;
  }
  if(t.indexOf("boot")>-1||t.indexOf("trail")>-1||t.indexOf("winter")>-1||t.indexOf("snow")>-1||t.indexOf("hiking")>-1){
    filterShop("Boots");recommendInChat(topRated("Boots",null),"Boots that laugh at weather:");return;
  }
  if(t.indexOf("court")>-1||t.indexOf("tennis")>-1||t.indexOf("basketball")>-1){
    filterShop("Court");recommendInChat(topRated("Court",null),"Court royalty, incoming:");return;
  }
  if(t.indexOf("street")>-1||t.indexOf("chunky")>-1||t.indexOf("holo")>-1){
    filterShop("Street");recommendInChat(topRated("Street",null),"Street lineup — chunky, prismatic, unbothered:");return;
  }
  if(t.indexOf("runner")>-1||t.indexOf("running")>-1||t.indexOf("run ")>-1||t.indexOf("marathon")>-1||t.indexOf("jog")>-1){
    filterShop("Runners");recommendInChat(topRated("Runners",null),"Runners filtered and ready. These are my fastest friends:");return;
  }
  if(t.indexOf("colour")>-1||t.indexOf("color")>-1||t.indexOf("mood")>-1){setHero(3);novaSay("Mood-reactive uppers shift colour with heart rate and weather. I put the MOODSHIFT PULSE on the hero so you can watch it vibe. Calm teal, winning lime.");document.getElementById("home").scrollIntoView({behavior:"smooth"});return;}
  if(t.indexOf("surprise")>-1){
    var pool=PRODUCTS.filter(function(p){return p.rating>=4.8;});var pick=pool[Math.floor(Math.random()*pool.length)];
    novaLastId=pick.id;setHero(pick.id);
    recommendInChat([pick],"The surprise algorithm (me) has spoken:");return;
  }
  if(t.indexOf("recommend")>-1||t.indexOf("suggest")>-1||t.indexOf("best")>-1||t.indexOf("popular")>-1||t.indexOf("pick")>-1){
    var tops=topRated("All",null);
    recommendInChat(tops,"My current obsessions, ranked by humans and one very opinionated robot:");return;
  }
  if(t.indexOf("thank")>-1){setMood("excited");novaSay("Anytime! That is literally what I am for. Now go make the future jealous.");return;}
  if(t.indexOf("hello")>-1||t.indexOf("hi")===0||t.indexOf("hey")>-1||t.indexOf("nova")>-1){
    novaSay("Hello hello! Nova here — I bob, I blink, I shop. Try: ‘runners under 250’, ‘take the tour’, or ‘surprise me’.");return;
  }
  if(t.indexOf("price")>-1||t.indexOf("cost")>-1||t.indexOf("cheap")>-1){
    recommendInChat(topRated("All",200).concat(topRated("Runners",null)).slice(0,3),"Best value from the future, coming up:");return;
  }
  novaSay("Ooh, good question — my circuits love that. I can: recommend shoes, filter the shop (‘show me boots’), work to a budget (‘under $250’), change the hero shoe, add a pick to your cart, explain shipping/returns/sizing, or run a tour. Which adventure?");
}
/* reveal + counters */
function animateCount(el){
  var target=parseFloat(el.getAttribute("data-count"));var dec=el.hasAttribute("data-decimal")?1:0;
  var start=null;
  function step(ts){
    if(!start)start=ts;var p=Math.min(1,(ts-start)/1400);var val=target*p;
    if(dec>0){el.textContent=(val/10).toFixed(1);}else{el.textContent=Math.round(val).toLocaleString();}
    if(p<1)requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}
var revealObs=new IntersectionObserver(function(entries){
  entries.forEach(function(en){
    if(!en.isIntersecting)return;
    en.target.classList.add("visible");
    en.target.querySelectorAll("[data-count]").forEach(function(el){if(!el._done){el._done=true;animateCount(el);}});
    en.target.querySelectorAll("[data-bar]").forEach(function(el){el.style.width=el.getAttribute("data-bar")+"%";});
    if(en.target.hasAttribute("data-count")&&!en.target._done){en.target._done=true;animateCount(en.target);}
    revealObs.unobserve(en.target);
  });
},{threshold:0.12});
document.querySelectorAll(".reveal").forEach(function(el){revealObs.observe(el);});
document.querySelectorAll("[data-count]").forEach(function(el){
  var o=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting&&!el._done){el._done=true;animateCount(el);o.disconnect();}});},{threshold:0.4});
  o.observe(el);
});
document.querySelectorAll("[data-bar]").forEach(function(el){
  var o=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){el.style.width=el.getAttribute("data-bar")+"%";o.disconnect();}});},{threshold:0.4});
  o.observe(el);
});
/* burger */
document.getElementById("burgerBtn").addEventListener("click",function(){
  var links=document.getElementById("navLinks");var open=links.classList.toggle("open");
  this.setAttribute("aria-expanded",open?"true":"false");this.textContent=open?"✕":"☰";
});
document.querySelectorAll(".nav-links a").forEach(function(a){a.addEventListener("click",function(){document.getElementById("navLinks").classList.remove("open");});});
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"){closeQuickView();closeCheckout();closeCart();closeNova();}
});
/* init */
renderHero();renderDrops();renderChips();renderShop();renderCart();updateCounts();renderChipsNova();
