const CHAT=window.FH_CHAT||"https://m.me/SpectrumNaturale";
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const im=f=>/^https:/.test(f)?f:"assets/img/"+f,peso=n=>"₱"+n.toLocaleString("en-PH"),priceOf=p=>p.price==null?"Price to follow":peso(p.price),find=id=>PRODUCTS.find(p=>p.id===id);
const AR='<span class="ar" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12h13M12 6l6 6-6 6"/></svg></span>';
let cart={};try{cart=JSON.parse(localStorage.getItem("fh-cart"))||{}}catch(e){}
if(!cart||typeof cart!=="object"||Array.isArray(cart))cart={};
Object.keys(cart).forEach(k=>{const n=Math.floor(+cart[k]);if(!find(k)||!(n>0))delete cart[k];else cart[k]=Math.min(n,999)});
const ONE=PRODUCTS.find(p=>p.boxes===1&&p.price!=null),saves=p=>ONE&&p.price!=null&&p.boxes>1?ONE.price*p.boxes-p.price:0,each=p=>p.price!=null&&p.boxes>1?"About "+peso(Math.round(p.price/p.boxes))+" a box":"";
const card=p=>`<article class="card${p.soon?" soon":""}"><a href="shop.html?id=${p.id}"><img class="clogo" src="assets/img/logo.webp" alt="" width="480" height="160"><img class="pack" src="${im(p.image)}" alt="Fiber Health Plus, ${p.name}" loading="lazy" width="1000" height="1000"><h3>${p.name}</h3></a><span class="pr-r"><span class="pill">${(p.short.split(", ")[1]||p.type).replace(".","").replace(/(\d)(\d{3})\b/,"$1,$2")}</span>${saves(p)>0?`<span class="pill pr-s">Save ${peso(saves(p))}</span>`:""}</span><p>${p.short}</p><div class="cfoot"><b>${p.soon?"Coming soon":priceOf(p)}${p.was&&p.price!=null?`<s>${peso(p.was)}</s>`:""}${each(p)?`<small>${each(p)}</small>`:""}</b>${p.soon?"":`<button class="add" data-add="${p.id}" aria-label="Add ${p.name} of Fiber Health Plus to cart">Add to cart</button>`}</div></article>`;
const q=new URLSearchParams(location.search);let type=q.get("type")||"All";
function list(){$$("[data-products]").forEach(el=>{const m=el.dataset.products;let a=PRODUCTS;
 if(m==="featured")a=a.filter(p=>p.featured);if(m==="related")a=a.filter(p=>p.id!==(q.get("id")||PRODUCTS[0].id)&&!p.soon).slice(0,3);if(m==="all"&&type!=="All")a=a.filter(p=>p.type===type);
 el.innerHTML=a.map(card).join("")||"<p>No products here yet. Choose All to see the full range.</p>"})}
const F=$("#filters");
function filters(){if(!F)return;F.innerHTML=["All",...new Set(PRODUCTS.map(p=>p.type))].map(t=>`<button aria-pressed="${t===type}">${t}</button>`).join("")}
if(F)F.onclick=e=>{const b=e.target.closest("button");if(b){type=b.textContent;filters();list()}};
filters();list();
const TB=$("#bar");if(TB){let i=0,h=false;const m=$$("p",TB);TB.onmouseenter=()=>h=true;TB.onmouseleave=()=>h=false;setInterval(()=>{if(h||document.hidden||TB.contains(document.activeElement))return;m[i].classList.remove("on");i=(i+1)%m.length;m[i].classList.add("on")},4500)}
const lines=()=>Object.entries(cart).map(([id,n])=>({p:find(id),n}));
function total(){const l=lines();return l.some(x=>x.p.price==null)?"We’ll confirm":peso(l.reduce((s,x)=>s+x.p.price*x.n,0))}
const cps=p=>+((p.short.match(/(\d+) capsules/)||[])[1]||0);
function row({p,n}){return `<div class="line"><img src="${im(p.image)}" alt="" width="1000" height="1000"><div><b>Fiber Health Plus</b><small>${p.name}, ${cps(p).toLocaleString()} capsules</small><div class="lf"><div class="qty"><button data-q="${p.id}" data-d="-1" aria-label="One less, ${p.name}">−</button><output>${n}</output><button data-q="${p.id}" data-d="1" aria-label="One more, ${p.name}">+</button></div><strong>${p.price==null?priceOf(p):peso(p.price*n)}</strong></div></div><button class="rmv" data-q="${p.id}" data-d="-999" aria-label="Remove ${p.name}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 7h14M10 7V5h4v2M7 7l1 12h8l1-12"/></svg></button></div>`}
// Cheapest way to get the same number of boxes, using the packs above.
const PK=PRODUCTS.filter(p=>p.price!=null&&p.boxes&&!p.soon).sort((a,b)=>b.boxes-a.boxes),best=n=>{const o=[];PK.forEach(p=>{const k=Math.floor(n/p.boxes);if(k)o.push([p,k]);n-=k*p.boxes});return{o,cost:o.reduce((s,[p,k])=>s+p.price*k,0)}},
 deal=()=>{const l=lines();if(!ONE||l.some(x=>x.p.price==null||!x.p.boxes))return null;const n=l.reduce((s,x)=>s+x.p.boxes*x.n,0),now=l.reduce((s,x)=>s+x.p.price*x.n,0),B=best(n);for(const m of[n+1,n+2]){const M=best(m);if(M.cost<now&&M.cost<B.cost)return{o:M.o,t:`${m} boxes cost ${peso(now-M.cost)} less than ${n} single boxes.`.replace(" single",l.length>1||l[0].p.boxes>1?"":" single"),k:`Make it ${m} boxes`}}if(B.cost<now)return{o:B.o,t:`The same ${n} boxes cost less as a pack.`,k:`Switch and save ${peso(now-B.cost)}`};for(let m=n+1;m<=n+2;m++){const M=best(m),d=M.cost-now;if(d<=(m-n)*ONE.price*.25)return{o:M.o,t:d<0?`${m} boxes cost ${peso(-d)} less than ${n}.`:`Get ${m} boxes for only ${peso(d)} more.`,k:`Make it ${m} boxes`}}return null};
document.addEventListener("click",e=>{if(e.target.closest("[data-deal]")){const d=deal();if(d){cart={};d.o.forEach(([p,k])=>cart[p.id]=k);draw()}}});
function draw(){const c=lines().reduce((s,x)=>s+x.n,0),n=$("#cartN");n.hidden=!c;n.textContent=c;
 const g=lines().reduce((s,x)=>s+cps(x.p)*x.n,0),empty='<div class="empty"><img src="assets/img/box-1.webp" alt="" width="1000" height="1000"><h3>Your cart is empty</h3><p>Pick your boxes to start.</p><a class="btn" href="shop.html">Go to the shop</a></div>',D=c?deal():null,tot=`${D?`<div class="pr-d"><p>${D.t}</p><button type="button" data-deal>${D.k}</button></div>`:""}<div class="tot"><p><span>Capsules</span><span>${g.toLocaleString()}</span></p><p><span>Delivery</span><span>Based on your address</span></p><p class="gt"><span>Total before delivery</span><b>${total()}</b></p></div>`;$("#cartC").textContent=c?c:"";
 $("#cartBody").innerHTML=c?`<div class="items">${lines().map(row).join("")}</div><div class="cfo">${tot}<a class="btn gold full" href="checkout.html">Checkout${AR}</a><button class="keep" type="button">Keep shopping</button></div>`:empty;
 const s=$("#sum");if(s)s.innerHTML=c?lines().map(row).join("")+tot:empty;
 $$("#order button").forEach(b=>b.disabled=!c);const CK=$(".cko");if(CK)CK.classList.toggle("nocart",!c);
 try{localStorage.setItem("fh-cart",JSON.stringify(cart))}catch(e){}}
const dlg=$("#cart"),open=()=>dlg.showModal();
const MB=$("#menuBtn"),menu=o=>{if(o)document.documentElement.style.setProperty("--mt",Math.round($(".head").getBoundingClientRect().bottom)+"px");document.body.classList.toggle("open",o);MB.setAttribute("aria-expanded",o);MB.setAttribute("aria-label",o?"Close menu":"Menu")};
MB.onclick=()=>menu(!document.body.classList.contains("open"));
document.addEventListener("click",e=>{if(document.body.classList.contains("open")&&(!e.target.closest(".head")||e.target.matches(".head")||e.target.closest("nav a")))menu(false)});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&document.body.classList.contains("open")){menu(false);MB.focus()}});
$("#cartBtn").onclick=()=>{menu(false);open()};$("#cartX").onclick=()=>dlg.close();dlg.onclick=e=>{if(e.target===dlg||e.target.closest(".keep"))dlg.close()};
function add(id,n=1){cart[id]=(cart[id]||0)+n;draw();if(!dlg.open)open()}
document.addEventListener("click",e=>{const a=e.target.closest("[data-add]"),b=e.target.closest("[data-q]");
 if(a)add(a.dataset.add,1);
 if(b){const k=b.dataset.q;cart[k]+=+b.dataset.d;if(cart[k]<1)delete cart[k];draw()}});
const P=$("#product");
if(P){const pk=PRODUCTS.filter(p=>!p.soon),caps=p=>+((p.short.match(/(\d+) capsules/)||[])[1]||0),G=[["box-open.webp","Open box"],["box-side.webp","Side of the box"],["blister.webp","Capsule pack"],["inside.jpg","What’s in the box"]];
 let cur=find(q.get("id"))||pk[0],ph="";
 P.innerHTML=`<section class="wrap buyp"><div class="stage"><div class="view"><img id="big" alt="" width="1000" height="1000"><span class="cap0"></span></div><div class="thumbs">${[["",""],...G].map(([s,t],i)=>`<button data-s="${s}" aria-label="${t||"Your boxes"}"><img src="${im(s||cur.image)}" alt=""></button>`).join("")}</div></div>
 <div class="pinfo"><h1>Fiber Health Plus</h1><p class="ld">Psyllium husk, herbs and 10 probiotic strains in one 750 mg capsule.</p>
 <fieldset class="pks"><legend>How many boxes?</legend>${pk.map(p=>`<label><input type="radio" name="pk" value="${p.id}"><i class="op-r"></i><span class="op-n"><b>${p.name}</b><small>${each(p)||caps(p)+" capsules"}</small></span>${saves(p)>0?`<em>Save ${peso(saves(p))}</em>`:""}<strong>${priceOf(p)}</strong></label>`).join("")}</fieldset>
 <p class="op-d" id="days" aria-live="polite"></p>
 <div class="pay"><button class="btn gold" id="ac">Add to cart</button><button class="btn" id="on">Order now${AR}</button></div>
 <ul class="oks">${["We deliver worldwide, and confirm the fee before you pay",`Have a question? <a href="${CHAT}" target="_blank" rel="noopener">Message us on Messenger</a>`,...(window.FH_CPR===""?[]:[window.FH_CPR||"FDA Registration No. FR-4000012211735 (validity date: 6 August 2026)"]),"Food supplement. No approved therapeutic claims"].map(t=>`<li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.500l4.500 4.500L19 7.500"/></svg><span>${t}</span></li>`).join("")}</ul>
 ${window.FH_INFO||""}<details><summary>All 19 ingredients</summary><p>Psyllium husk powder, Fennel seed powder, Rose hips powder, Papaya leaf powder, Ama berry extract, Garlic bulb powder, Echinacea root powder, Passion flower powder, Valerian root powder, Lactobacillus acidophilus, Lactobacillus plantarum, Lactobacillus casei, Lactobacillus rhamnosus, Lactobacillus paracasei, Lactobacillus breve, Lactobacillus salivarius, Bifidobacterium lactis, Bifidobacterium longum, Streptococcus thermophilus.</p></details></div></section>
 <div class="sbar" inert><img alt="" width="1000" height="1000"><p><b></b><small></small></p><button class="btn gold">Add to cart</button></div>`;
 const B=$("#big"),SB=$(".sbar"),show=()=>{const s=ph||cur.image,src="assets/img/"+s;if(B.getAttribute("src")!==src){B.src=src;B.className=ph.endsWith(".jpg")?"cover":"";B.style.animation="none";B.offsetWidth;B.style.animation=""}B.alt=ph?G.find(g=>g[0]===ph)[1]:"Fiber Health Plus, "+cur.name;$(".cap0").textContent=ph?B.alt:`${cur.name}, ${caps(cur).toLocaleString()} capsules`;
  $$(".thumbs button",P).forEach(k=>k.setAttribute("aria-pressed",k.dataset.s===ph));$(".thumbs img",P).src=im(cur.image);$$("[name=pk]",P).forEach(k=>k.checked=k.value===cur.id);
  const lo=Math.floor(caps(cur)/9),hi=Math.floor(caps(cur)/6);$("#days").innerHTML=`Lasts one person about <b>${lo} to ${hi} days</b>, at 6 to 9 capsules a day.`;
  $("img",SB).src=im(cur.image);$("b",SB).textContent=cur.name;$("small",SB).textContent=priceOf(cur)};
 P.onchange=e=>{if(e.target.name==="pk"){cur=find(e.target.value);ph="";show()}};
 P.onclick=e=>{const t=e.target.closest("[data-s]");if(t){ph=t.dataset.s;show()}
  if(e.target.closest("#ac")||e.target.closest(".sbar .btn"))add(cur.id);if(e.target.closest("#on")){cart={[cur.id]:1};draw();location.href="checkout.html"}};
 const PY=$(".pay"),bar=()=>{const c=PY.getBoundingClientRect(),u=c.bottom<80||c.top>innerHeight-70;SB.classList.toggle("up",u);SB.inert=!u};addEventListener("scroll",bar,{passive:true});addEventListener("resize",bar);show();bar()}
const C=$(".check");
if(C)C.onclick=e=>{const b=e.target.closest(".qty button");if(!b)return;const o=$("output",b.parentNode);o.textContent=Math.max(0,+o.textContent+(b.nextElementSibling?-1:1));
 const g=$$("li",C).reduce((s,l)=>s+l.dataset.g*$("output",l).textContent,0);C.classList.toggle("ck-on",g>0);$("#g").textContent=+g.toFixed(1);$("#gm").style.width=Math.min(100,g*4)+"%";
 $("#gt").textContent=!g?"Add a food to start.":g>=25?"You’ve reached the daily target.":`${+(25-g).toFixed(1)} g to go to reach 25 g.`};
const M=$("#msg");if(M)M.onsubmit=e=>{e.preventDefault();if(!check(M)||!once())return;const d=new FormData(M);chat(`${d.get("text")}\n\n${d.get("name")}\n${d.get("phone")}`,$("#mstat"),"message")};
const copyT=async t=>{try{await navigator.clipboard.writeText(t);return true}catch(e){const a=document.createElement("textarea");a.value=t;a.style.cssText="position:fixed;opacity:0";document.body.append(a);a.select();let k=false;try{k=document.execCommand("copy")}catch(e){}a.remove();return k}};
// Copies the message, opens Messenger, then shows what to do next. The customer still has to press send.
const chat=async(t,box,what)=>{const u=CHAT+"?text="+encodeURIComponent(t),phone=matchMedia("(pointer:coarse)").matches,cp=copyT(t);if(!phone)window.open(u,"_blank","noopener");const k=await Promise.race([cp,new Promise(z=>setTimeout(()=>z(false),600))]);
 box.innerHTML=`<div class="ms-g" tabindex="-1"><h3>One last step: press send in Messenger</h3><p>${k?`Your ${what} is already typed in the chat. Just press send. If the chat box is empty, paste it, because we copied it for you.`:`Copy your ${what} below, paste it in the chat, then press send.`}</p><pre></pre><div class="row"><a class="btn small" target="_blank" rel="noopener">Open Messenger again</a><button class="btn small line" type="button">Copy again</button></div></div>`;
 $("pre",box).textContent=t;$("a",box).href=u;$("button",box).onclick=async e=>{const y=await copyT(t);e.target.textContent=y?"Copied":"Select the text above"};const g=$(".ms-g",box);g.focus({preventScroll:true});g.scrollIntoView({block:"nearest",behavior:"smooth"});if(phone)location.href=u};
// Every form: no blank answers, and the phone number needs 7 to 15 digits.
const check=f=>{$$("input,textarea",f).forEach(e=>{if(e.type==="radio")return;const v=e.value.trim(),d=v.replace(/\D/g,"");let m="";if(e.required&&!e.disabled&&e.value&&!v)m="Please fill this in.";if(e.type==="tel"&&v&&(d.length<7||d.length>15||/[a-z]/i.test(v)))m="Please type a complete phone number, like 0917 123 4567.";e.setCustomValidity(m)});return f.reportValidity()};
let sent=0;const once=()=>{const t=Date.now();if(t-sent<1500)return false;sent=t;return true};
[$("#order"),$("#msg"),$("#partner")].forEach(f=>{if(f){f.noValidate=true;f.addEventListener("input",e=>e.target.setCustomValidity&&e.target.setCustomValidity(""))}});
// If the connection dropped while saving an order, it is sent again on the next page, for up to a day.
const waiting=()=>{try{const w=JSON.parse(localStorage.getItem("fh-wait"));return(Array.isArray(w)?w:w?[w]:[]).filter(x=>Date.now()-x.at<864e5)}catch(e){return[]}},keepW=w=>{try{w.length?localStorage.setItem("fh-wait",JSON.stringify(w)):localStorage.removeItem("fh-wait")}catch(e){}};
const send=(b,n=0)=>window.FH_RPC(b).then(r=>{if(r.ok||r.status===400)keepW(waiting().filter(x=>x.b.p_code!==b.p_code));else throw 0}).catch(()=>{if(n<4)setTimeout(()=>send(b,n+1),[800,2000,5000,12000][n])}),flush=()=>waiting().forEach(x=>send(x.b));
if(window.FH_RPC){flush();addEventListener("online",flush)}
const O=$("#order");
if(O){const nb=()=>lines().reduce((s,x)=>s+(x.p.boxes||0)*x.n,0),home=()=>/^\s*(ph|phil|pilipinas)/i.test(O.country.value)||!O.country.value.trim(),
 item=({p,n})=>{const k=p.boxes||1;return `${k===1?`${n} ${n>1?"boxes":"box"}`:n>1?`${n} packs of ${k} boxes`:`${k} boxes`}${p.price!=null?": "+peso(p.price*n):""}`},
 text=()=>{const d=new FormData(O),l=lines();return `NEW ORDER: Fiber Health Plus\n\n${l.map(item).join("\n")}${l.length>1||(l[0].n>1&&l[0].p.boxes>1)?`\nBoxes in all: ${nb()}`:""}\nTotal: ${total()} (delivery fee not included yet)\n\nName: ${d.get("name")}\nMobile: ${d.get("phone")}\nAddress: ${["street","brgy","city","prov","zip","country"].map(k=>(d.get(k)||"").trim()).filter(Boolean).join(", ")}${d.get("mark")?"\nLandmark: "+d.get("mark"):""}${d.get("notes")?"\nNote: "+d.get("notes"):""}\n\nPlease confirm the delivery fee and how to pay.`},st=$("#ostat");
 const place=()=>{const h=home();$("#brg").hidden=!h;O.brgy.disabled=!h;$("#prl").firstChild.textContent=h?"Province":"State or province";O.zip.required=!h;$("#zpl").firstChild.textContent=h?"ZIP code (optional)":"ZIP or postal code"};O.country.oninput=place;place();
 // Saves the order in the admin panel too. The same order keeps the same code, so tapping twice does not save it twice.
 const save=t=>{if(!window.FH_RPC)return t;const d=new FormData(O),g=k=>(d.get(k)||"").trim();let c;try{const L=JSON.parse(sessionStorage.getItem("fh-o")||"[]");if(L[0]===t&&Date.now()-L[2]<12e4)c=L[1]}catch(e){}
  if(!c){const A="ABCDEFGHJKMNPQRSTUVWXYZ23456789";c="FH-"+[...crypto.getRandomValues(new Uint8Array(6))].map(x=>A[x%A.length]).join("");try{sessionStorage.setItem("fh-o",JSON.stringify([t,c,Date.now()]))}catch(e){}}
  const b={p_code:c,p_name:g("name"),p_phone:g("phone"),p_address:["street","brgy","city","prov","zip","country"].map(g).filter(Boolean).join(", "),p_country:g("country"),p_landmark:g("mark"),p_note:g("notes"),p_items:lines().map(x=>({id:x.p.id,n:x.n}))};
  keepW([...waiting().filter(x=>x.b.p_code!==c),{at:Date.now(),b}]);send(b);const nl=String.fromCharCode(10);return t.replace(nl,nl+"Order code: "+c+nl)};
 if(window.FH_RPC)O.insertAdjacentHTML("beforeend",'<p class="note w">We save these details only to process and deliver your order. <a href="privacy.html">Privacy</a></p>');
 O.onsubmit=e=>{e.preventDefault();if(lines().length&&check(O)&&once())chat(save(text()),st,"order")};}
const PF=$("#partner");if(PF)PF.onsubmit=e=>{e.preventDefault();if(!check(PF)||!once())return;const d=new FormData(PF);chat(`Hi! I’m interested in partnering with Spectrum Naturale.\n\nI am a: ${d.get("kind")}\nName: ${d.get("name")}${d.get("biz")?"\nBusiness: "+d.get("biz"):""}\nMobile: ${d.get("phone")}\nArea: ${d.get("area")}${d.get("text")?"\n\n"+d.get("text"):""}`,$("#pstat"),"message")};
draw();
// Old tab check. When someone comes back to a tab after the site was updated, the page refreshes once by itself.
window.SITEV=v=>{if(v<=window.PAGEV)return;try{if(sessionStorage.getItem("fh-v")===String(v))return;sessionStorage.setItem("fh-v",v)}catch(e){return}FH_RELOAD()};
window.FH_RELOAD=()=>{try{sessionStorage.setItem("fh-f",JSON.stringify($$("form input:not([type=radio]),form textarea").map(e=>[e.form.id,e.name,e.value])))}catch(e){}location.reload()};
try{const k=sessionStorage.getItem("fh-f");if(k){sessionStorage.removeItem("fh-f");JSON.parse(k).forEach(([f,n,v])=>{const e=document.getElementById(f)?.elements[n];if(e&&v){e.value=v;if(e.oninput)e.oninput()}})}}catch(e){}
const fresh=()=>{if(document.hidden)return;const s=document.createElement("script");s.src="assets/version.js?t="+Date.now();s.onload=s.onerror=()=>s.remove();document.head.append(s)};
document.addEventListener("visibilitychange",fresh);addEventListener("pageshow",fresh);addEventListener("focus",fresh);
const PL=$("#play"),PB=$("#playB"),VS=VIDEOS.filter(v=>v.show!==false);
const vsrc=f=>/^https:/.test(f)?f:encodeURI("assets/videos/"+f)+"?v=2",slot=f=>VS.find(v=>v.file===f)||VS[0];
const FB=["box-1","box-open","blister","box-3","caps"],SV=d=>`<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`,PLAY='<path class="f" d="M9 6.500l9 5.500-9 5.500z"/>',reel=v=>{const k=VIDEOS.indexOf(v)%5;return `<figure class="rw"><div class="reel c${k%3}" data-v="${v.id}"><img class="fb" src="assets/img/${FB[k]}.webp" alt="" loading="lazy">${v.poster?`<img class="th" src="${vsrc(v.poster)}" alt="" loading="lazy">`:v.cover?`<img class="th" src="https://drive.google.com/thumbnail?id=${v.id}&sz=w480" alt="" loading="lazy" onerror="this.remove()">`:""}${v.file?`<video data-src="${vsrc(v.file)}" muted loop playsinline preload="none" tabindex="-1"></video>`:""}<button class="rp" aria-label="Play here: ${v.title}"><i>${SV(PLAY+'<path class="s" d="M4.500 10v4h3l4 3.500v-11L7.500 10z"/><path class="on" d="M15 9.500c1.300 1.500 1.300 3.500 0 5M17.500 7.500c2.400 2.700 2.400 6.300 0 9"/><path class="no" d="M15.500 10l4 4M19.500 10l-4 4"/>')}</i></button><button class="rx" aria-label="Watch bigger: ${v.title}">${SV('<path d="M14 5h5v5M19 5l-6 6M10 19H5v-5M5 19l6-6"/>')}</button><svg class="rl" aria-hidden="true"><rect pathLength="100"/></svg></div><figcaption>${v.title}</figcaption></figure>`};
let vg="All";const vids=()=>$$("[data-videos]").forEach(e=>e.innerHTML=VS.filter(v=>e.dataset.videos==="plants"?v===slot("fiber-lang-ba.mp4"):e.dataset.videos==="shop"?v===slot("bakit-probiotics.mp4"):e.dataset.videos==="home"?v.home:vg==="All"||v.group===vg).map(reel).join(""));vids();
const VT=$(".vt");if(VT&&VS.length<10)VT.hidden=true;else if(VT){const d=()=>VT.innerHTML=["All",...new Set(VS.map(v=>v.group))].map(g=>`<button aria-pressed="${g===vg}">${g}</button>`).join("");d();VT.onclick=e=>{const t=e.target.closest("button");if(t){vg=t.textContent;d();vids();watch()}}}
const frame=id=>`<iframe src="https://drive.google.com/file/d/${id}/preview" allow="autoplay; fullscreen" allowfullscreen title="Video"></iframe>`;
const RS=r=>{const m=$("video",r),s=r.classList.contains("live");$(".rp",r).setAttribute("aria-label",(s?"Pause: ":m?"Turn on sound: ":"Play here: ")+r.nextElementSibling.textContent)};
const quiet=x=>$$(".reel").forEach(r=>{if(r===x)return;delete r.dataset.stop;$("iframe",r)?.remove();const m=$("video",r);r.classList.remove("live","fr");if(m){m.muted=true;if(r.classList.contains("has")&&r.dataset.seen==="1")m.play().catch(()=>{})}RS(r)});
const RO=new IntersectionObserver(es=>es.forEach(e=>{const r=e.target,m=$("video",r);r.dataset.seen=e.isIntersecting?1:0;if(!m)return;if(!e.isIntersecting)return m.pause();if(!m.src){m.src=m.dataset.src;m.muted=true}if(!PL.open)m.play().catch(()=>{})}),{threshold:.2});
const watch=()=>{RO.disconnect();$$(".reel").forEach(r=>{const m=$("video",r);RS(r);if(m){m.onplaying=()=>r.classList.add("has","go");m.onpause=()=>r.classList.remove("go");m.onerror=()=>{r.classList.remove("has","go");m.remove()};m.ontimeupdate=()=>$(".rl rect",r).style.strokeDashoffset=m.duration?100-100*m.currentTime/m.duration:100}RO.observe(r)})};watch();
const nudge=()=>{if(document.hidden||PL.open)return;$$(".reel").forEach(r=>{const m=$("video",r);if(m&&m.src&&m.paused&&r.dataset.seen==="1"&&!r.dataset.stop)m.play().catch(()=>{if(!r.classList.contains("live"))m.muted=true})})};setInterval(nudge,1200);["pointerdown","keydown","scroll","visibilitychange"].forEach(k=>document.addEventListener(k,nudge,{passive:true}));
document.addEventListener("click",e=>{const r=e.target.closest(".reel"),i=e.target.closest("[data-img]");
 if(r){const m=$("video",r),big=e.target.closest(".rx");
  if(big){const at=m?m.currentTime:0,src=m&&r.classList.contains("has")?m.src:"";quiet();$$(".reel video").forEach(x=>x.pause());PL.className="vd";PB.innerHTML=src?`<video src="${src}" controls autoplay playsinline></video>`:frame(r.dataset.v);if(src)$("video",PB).currentTime=at;PL.showModal()}
  else if(m&&r.classList.contains("has")){quiet(r);if(r.classList.contains("live")&&!m.paused){m.pause();r.dataset.stop=1}else{delete r.dataset.stop;if(!r.classList.contains("live"))m.currentTime=0;r.classList.add("live");m.muted=false;m.play().catch(()=>{})}RS(r)}
  else{quiet(r);r.classList.add("fr");if(!$("iframe",r))$(".rp",r).insertAdjacentHTML("beforebegin",frame(r.dataset.v))}}
 if(i){PL.className="im";PB.innerHTML=`<img src="${i.dataset.img}" alt="${$("img",i).alt}">`;PL.showModal()}});
$("#playX").onclick=()=>PL.close();PL.onclick=e=>{if(e.target===PL)PL.close()};PL.addEventListener("close",()=>{PB.innerHTML="";quiet()});
$$(".ingr .tog button").forEach(t=>t.onclick=()=>{$$(".ingr .tog button").forEach(x=>x.setAttribute("aria-pressed",x===t));$$(".ring ul").forEach(u=>u.hidden=!u.classList.contains(t.dataset.g))});
const Y=$(".day");if(Y&&!matchMedia("(prefers-reduced-motion:reduce)").matches){document.documentElement.classList.add("js");new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){Y.classList.add("in");o.disconnect()}},{threshold:.18}).observe(Y)}
// GLASS CAPSULE. Powder and the 10 named beads pour in while you scroll.
const glass=G=>{const S=$("ul",G),bd=$$("li",S),[c0,c1]=$$("canvas",G),[iR,iL]=$$("img",G),sh=$(".gsh",G),lg=$$(".glg b",G.parentNode).map(e=>({e,n:+e.textContent})),cl=v=>v<0?0:v>1?1:v,sg=(p,a,z)=>cl((p-a)/(z-a)),io=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
 const T=S.cloneNode(true);T.className="nm";T.setAttribute("aria-hidden","true");G.append(T);const tx=$$("li",T),O=[0,1,2,3.5,4.5,6,7,4,5,0];const F=[[-2.33,.02],[-1.64,-.36],[-1.62,.42],[-.915,-.40],[-.915,.38],[-.065,-.37],[-.065,.41],[.93,-.39],[.93,.39],[1.86,.02]],A=[[-1.08,-.42],[-.42,-.62],[-.72,.2],[.3,-.5],[-.06,.14],[-.5,.86],[.62,.12],[.16,.74],[.88,.72],[1.08,-.3]];
 const X=[c0,c1].map(c=>c.getContext("2d")),pal=["#cabd75","#b9ab5a","#a89842","#9a8825","#8b770b","#786505","#b9ab5a","#a89842","#cabd75","#706733"].map(h=>{const c=document.createElement("canvas");c.width=c.height=24;const x=c.getContext("2d"),g=x.createRadialGradient(9,8,1,12,12,12);g.addColorStop(0,"#fff");g.addColorStop(.16,h);g.addColorStop(.72,h);g.addColorStop(1,"#5c4c08");x.fillStyle=g;x.beginPath();for(let i=0;i<9;i++){const a=i/9*6.283,q=9.2+Math.sin(i*5.1+h.charCodeAt(2))*2.4;x.lineTo(12+Math.cos(a)*q,12+Math.sin(a)*q)}x.fill();return c});
 const tex=(()=>{const N=512,c=document.createElement("canvas");c.width=c.height=N;const x=c.getContext("2d");x.fillStyle="#a5963d";x.fillRect(0,0,N,N);let s=11;const q=()=>(s=(s*16807)%2147483647)/2147483647,K=["#d3c783","#c2b469","#b3a550","#a29338","#8f7f1f","#7c6a0d"];const dot=(X,Y,z,f,a)=>{x.globalAlpha=a;x.fillStyle=f;for(const e of X<4?[0,N]:X>N-4?[0,-N]:[0])for(const d of Y<4?[0,N]:Y>N-4?[0,-N]:[0])x.fillRect(X+e,Y+d,z,z*.86)};for(let i=0;i<26000;i++){const z=.9+q()*q()*2.3,X=q()*N,Y=q()*N,f=K[q()*6|0];dot(X+.5,Y+.7,z,"#4e4204",.30);dot(X,Y,z,f,.5+q()*.4)}return c})(),pt=X.map(x=>x.createPattern(tex,"repeat"));let sd=7;const rn=()=>(sd=(sd*16807)%2147483647)/2147483647;const SF=x=>-.50+.045*Math.sin(1.7*x+.6)+.02*Math.sin(4.3*x);let u=1,V=false,W=0,H=0,dp=1,ox=0,oy=0,gr=[];
 const mk=()=>{sd=7;gr=[];const n=V?520:1100,rim=x=>Math.abs(x)>1.95?Math.sqrt(Math.max(0,.86-(Math.abs(x)-1.95)**2)):.93;
  for(let i=0;i<n;i++){const fl=i%14===0;let x,y,m,g=0;do{x=(rn()-.5)*5.7;m=rim(x);if(fl)y=(rn()*2-1)*(m-.05);else if(V){x=-1.8+(rn()-.5)*.11;m=.95;y=(rn()*2-1)*.9}else y=SF(x)+(rn()+rn()-1)*.045}while(g++<40&&Math.abs(y)>m-.02);
   gr.push({x,y,f:fl,r:.006+rn()*rn()*.013,c:pal[rn()*10|0],L:V?rn()<.5:x<-.05,sx:(rn()+rn()-1)*1.5,sy:(rn()+rn()-1)*.95+.1,a:rn()*.27,m:(rn()-.5)*1.1,t:rn()*6.28,fr:false,z:rn()*6.28})}};
 const size=(w,avail)=>{V=innerWidth<=1000;u=V?Math.min(w/2.2,136):Math.max(118,Math.min(w/6.15,avail/2.22,190));W=innerWidth;H=(V?6.15:2.22)*u;G.style.height=H+"px";dp=Math.min(devicePixelRatio||1,V?2:1.5);const pad=.35*u;[c0,c1].forEach(c=>{c.width=W*dp;c.height=(H+2*pad)*dp;c.style.cssText=`width:${W}px;height:${H+2*pad}px;left:${(w-W)/2}px;top:${-pad}px`});ox=W/2;oy=H/2+pad;[iL,iR].forEach(e=>e.style.width=6.6*u+"px");const rb=V?.37:.337;T.style.cssText=S.style.cssText=`--b:${2*rb*u}px;font-size:${u*(V?.094:.0845)}px`;mk()};
 let hold=0,sway=0;
 const draw=(p,t,v=0)=>{const k=io(sg(p,.34,.74)),o=1-k;hold+=(Math.max(-1,Math.min(1,v*60))-hold)*.08;const th=((V?-3:7)*o+(t?Math.sin(t/2800)*.35:0)+hold*.8)*Math.PI/180,cs=Math.cos(th),sn=Math.sin(th),gap=(V?.62:1.45)*o,bob=t?Math.sin(t/1700)*.014:0,
  at=(x,y,L)=>{x+=L?-gap:gap;const X=x*cs-y*sn,Y=x*sn+y*cs+bob;return V?[-Y*u,X*u]:[X*u,Y*u]},fr=(x,y)=>V?[-y*u*.72,x*u*1.1]:[x*u,y*u];
  [[iL,1],[iR,0]].forEach(([e,L])=>{const c=at(0,0,L);e.style.transform=`translate(-50%,-50%) translate(${c[0].toFixed(2)}px,${c[1].toFixed(2)}px) rotate(${((V?90:0)+th*180/Math.PI).toFixed(3)}deg)`});
  sh.style.opacity=(.25+.75*k).toFixed(3);
  bd.forEach((e,i)=>{const s=io(sg(p,.08+O[i]*.036,.42+O[i]*.036)),q=1-s,L=F[i][0]<.45,E=at(F[i][0]+(V&&Math.abs(F[i][1])>.3?0:0),F[i][1]*(V?1.06:1),L),C=at(L?.1:-.1,F[i][1]*.35,L),Z=fr(A[i][0],A[i][1]),w=t?t/1500+i*1.9:0,am=(.012+.04*q)*u;tx[i].style.transform=e.style.transform=`translate(-50%,-50%) translate(${(q*q*Z[0]+2*q*s*C[0]+s*s*E[0]+(t?Math.sin(w)*am:0)).toFixed(2)}px,${(q*q*Z[1]+2*q*s*C[1]+s*s*E[1]+(t?Math.cos(w*1.23)*am:0)).toFixed(2)}px) rotate(${(q*(i%2?13:-11)+(t?Math.sin(w*.8)*1.6:0)).toFixed(2)}deg) scale(${(1+.1*q).toFixed(3)})`});
  X.forEach(x=>{x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,x.canvas.width,x.canvas.height)});
  const lv=io(sg(p,.16,.66));if(lv>.001)for(const L of[1,0]){const R=L?.965:.92,xc=L?-1.95:1.995,mx=L?.40:-.53,up=1-lv,hull=x=>{const d=Math.abs(x)-Math.abs(xc);return d>0?Math.sqrt(Math.max(0,R*R-d*d)):R},sf=x=>{const m=Math.min(1,Math.abs(x-mx)/.7);return Math.max(-hull(x),Math.min(hull(x),SF(x)+up*1.0+o*.55*(1-m)*(1-m)))};
   X.forEach((c,k)=>{if(k)return;const a=at(0,0,L),e=at(1,0,L),f=at(0,1,L);c.setTransform(dp,0,0,dp,(ox+a[0])*dp,(oy+a[1])*dp);const P=(x,y)=>[x*(e[0]-a[0])+y*(f[0]-a[0]),x*(e[1]-a[1])+y*(f[1]-a[1])],tip=xc+(L?-R:R);c.beginPath();
    if(V){const s1=-1.8+up*4.7,s0=Math.max(L?-1.8:mx,s1),end=L?mx:tip;if(L&&s0>=mx)return;const N=26;for(let q=0;q<=N;q++){const y=-hull(s0)+2*hull(s0)*q/N;c[q?"lineTo":"moveTo"](...P(s0+.05*Math.sin(y*4+1),y))}for(let q=0;q<=40;q++){const x=s0+(end-s0)*(1-(1-q/40)**2);c.lineTo(...P(x,hull(x)))}for(let q=40;q>=0;q--){const x=s0+(end-s0)*(1-(1-q/40)**2);c.lineTo(...P(x,-hull(x)))}}
    else{const N=44,t=k?x=>Math.min(hull(x),Math.max(sf(x),.635+.03*Math.sin(3.1*x+2)+.016*Math.sin(11*x))):sf;for(let q=0;q<=N;q++){const w=q/N,x=tip+(mx-tip)*w*w;c[q?"lineTo":"moveTo"](...P(x,t(x)))}for(let q=N;q>=0;q--){const x=tip+(mx-tip)*q*q/N/N;c.lineTo(...P(x,hull(x)))}}
    c.closePath();c.fillStyle=pt[k];c.fill();const A=V?P(0,-R):P(0,-.1),B=V?P(0,R):P(0,R),gd=c.createLinearGradient(...A,...B);if(V){gd.addColorStop(0,"#4a3d0066");gd.addColorStop(.25,"#fff6c022");gd.addColorStop(.6,"#fff6c000");gd.addColorStop(1,"#4a3d0077")}else{gd.addColorStop(0,"#fff6c03a");gd.addColorStop(.45,"#fff6c000");gd.addColorStop(1,"#4a3d0088")}c.fillStyle=gd;c.fill()})}
  X.forEach(x=>x.setTransform(1,0,0,1,0,0));
  for(const g of gr){const s=io(sg(p,.05+g.a,.42+g.a*1.15)),q=1-s,E=at(g.x+(g.f&&t?Math.sin(t/2600+g.t)*.05:0),g.y+(g.f&&t?Math.cos(t/3100+g.z)*.04:0),g.L);let X0=E[0],Y0=E[1];if(q>.0005){const C=at(g.L?.15:-.15,g.m,g.L),Z=fr(g.sx,g.sy);X0=q*q*(Z[0]+(t?Math.sin(t/1300+g.t)*7:0))+2*q*s*C[0]+s*s*E[0];Y0=q*q*(Z[1]+(t?Math.cos(t/1500+g.z)*7:0))+2*q*s*C[1]+s*s*E[1]}const R=g.r*u*dp;(g.fr?X[1]:X[0]).drawImage(g.c,(ox+X0)*dp-R,(oy+Y0)*dp-R,2*R,2*R)}
  lg.forEach((g,i)=>{const n=Math.round(g.n*sg(p,.36+i*.03,.58+i*.03));if(g.l!==n){g.l=n;g.e.textContent=n}})};
 return{size,draw}};
const CS=$(".pbx"),GZ=CS&&glass($(".glz",CS)),fit=()=>{const G=$(".glz",CS),k=$(".stk",CS),o=[...k.children].filter(e=>e!==G).reduce((s,e)=>s+e.offsetHeight,0);GZ.size(k.clientWidth,innerHeight<700?430:innerHeight-84-o-104)};
if(CS&&matchMedia("(prefers-reduced-motion:reduce)").matches){const f=()=>{fit();GZ.draw(1,0)};f();addEventListener("resize",f);document.fonts&&document.fonts.ready.then(f)}
if(CS&&!matchMedia("(prefers-reduced-motion:reduce)").matches){
 const cl=v=>v<0?0:v>1?1:v;CS.classList.add("mo");
 const cap=$(".glz",CS),stk=$(".stk",CS);
 let pin=false,wide=true,cur=0,run=false;
 const size=()=>{wide=innerWidth>1000;CS.classList.remove("pin");fit();pin=wide&&innerHeight>=700&&stk.offsetHeight<innerHeight-84;CS.classList.toggle("pin",pin)};
 const prog=()=>{const H=innerHeight;if(pin){const c=CS.getBoundingClientRect();return cl((76-c.top)/(c.height-stk.offsetHeight))}const c=cap.getBoundingClientRect();return cl((H*(wide?.95:.86)-c.top)/(wide?H*.62:c.height*.84))};
 const draw=(p,t,v)=>GZ.draw(p,t,v);
 const loop=t=>{if(!run)return;const p=prog(),d=p-cur;const was=cur;cur=Math.abs(d)<.0004?p:cur+d*.1;draw(cur,t,cur-was);requestAnimationFrame(loop)};
 new IntersectionObserver(es=>{const w=es[0].isIntersecting;if(w&&!run){run=true;requestAnimationFrame(loop)}else run=w},{rootMargin:"200px"}).observe(CS);
 size();addEventListener("resize",size);document.fonts&&document.fonts.ready.then(size);cur=prog();draw(cur,0);
 $$('a[href="#probiotics"]').forEach(a=>a.onclick=e=>{if(!pin)return;e.preventDefault();const y=CS.getBoundingClientRect().top+scrollY;scrollTo({top:y+(CS.offsetHeight-stk.offsetHeight)*.97-76,behavior:"smooth"})})}
// SCROLL MOTION. One quiet fade for each block. To turn it off, delete this part.
if(!matchMedia("(prefers-reduced-motion:reduce)").matches&&"animate" in Element.prototype){
 const eye=new IntersectionObserver(es=>{let n=0;es.forEach(e=>{if(!e.isIntersecting)return;const t=e.target;eye.unobserve(t);t.style.opacity="";t.animate([{offset:0,opacity:0,transform:"translateY(16px)"}],{duration:650,delay:Math.min(n++*70,210),easing:"cubic-bezier(.2,.7,.3,1)",fill:"backwards"});
  $$(".bars i",t).forEach(i=>i.animate([{offset:0,backgroundSize:"0% 100%"}],{duration:900,easing:"cubic-bezier(.2,.7,.3,1)"}))})},{rootMargin:"0px 0px -5% 0px"}),done=new Set();
 $$(".order,.close,.check,.phd,.pick .cards,.ring,.cells,.reels,.photos,.bento,.hw ul,.three,.steps,.faq,.map,.st2>*,.by2>*,.hfaq>*,.gap>*,.use>*,.contact>*,.pl2>*,.co-mv>*,.co-of,.co-who").forEach(e=>{if([...done].some(d=>d.contains(e)))return;done.add(e);e.style.opacity=0;eye.observe(e)})}
const FS=$("#fs");if(FS)FS.oninput=()=>{const w=FS.value.trim().toLowerCase();let n=0;$$(".faq details").forEach(d=>{const h=!w||d.textContent.toLowerCase().includes(w);d.hidden=!h;d.open=!!w&&h&&n<3;n+=h});$("#fn").hidden=n>0};
const BV=$(".ban video");if(BV&&matchMedia("(prefers-reduced-motion:reduce)").matches){BV.removeAttribute("autoplay");BV.pause()}
const H=$(".hero");
if(H){const S=$$(".slide"),D=$$(".dot"),still=matchMedia("(prefers-reduced-motion:reduce)").matches;let n=0,off=still,hold=false,seen=true,t;
 H.classList.toggle("off",off);const V=$(".wind"),vid=()=>{V.muted=true;off||!seen||document.hidden?V.pause():V.play().catch(()=>{})};
 const label=()=>$(".pp").setAttribute("aria-label",off?"Play slides":"Pause slides"),
 plan=()=>{clearTimeout(t);H.classList.toggle("hold",hold||off||!seen);vid();if(!off&&!hold&&seen&&!document.hidden)t=setTimeout(()=>go(n+1),6000)},
 go=k=>{hold=false;n=(k+S.length)%S.length;S.forEach((s,i)=>{s.inert=i!==n;s.classList.toggle("on",i===n)});H.classList.toggle("s2",n===1);H.classList.toggle("s3",n===2);D.forEach((d,i)=>d.setAttribute("aria-current",i===n));plan()};
 D.forEach((d,i)=>d.onclick=()=>go(i));$(".pv").onclick=()=>go(n-1);$(".nx").onclick=()=>go(n+1);$(".pp").onclick=()=>{off=!off;H.classList.toggle("off",off);label();plan()};
 $$(".htext .btn",H).forEach(k=>{k.onmouseenter=()=>{hold=true;plan()};k.onmouseleave=()=>{hold=false;plan()};k.onfocus=()=>{hold=k.matches(":focus-visible");plan()};k.onblur=()=>{hold=false;plan()}});
 let x=null,y0;H.addEventListener("touchstart",e=>{x=e.touches[0].clientX;y0=e.touches[0].clientY},{passive:true});H.addEventListener("touchend",e=>{const d=e.changedTouches[0].clientX-x,v=e.changedTouches[0].clientY-y0;if(Math.abs(d)>45&&Math.abs(d)>Math.abs(v)*1.5)go(n+(d<0?1:-1))},{passive:true});
 document.addEventListener("visibilitychange",plan);new IntersectionObserver(e=>{seen=e[0].isIntersecting;plan()}).observe(H);
 addEventListener("load",()=>$$(".slide img").forEach(i=>i.loading="eager"));label();go(0)}
