// Loads the prices, videos, FAQ and details saved in the admin panel, then starts the site.
// If the database is not connected or can't be reached, the site uses the files in this folder.
(()=>{const C=window.FH_CONFIG||{},K="fh-live",esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])),
 OLD={"mobile": "+63 928 850 5050", "landline": "(02) 8808 1144", "email": "fiberhealth@spectrumnaturale.com.ph", "messenger": "SpectrumNaturale", "facebook": "https://www.facebook.com/SpectrumNaturale", "address": "Spectrum Bldg., Garcia Cmpd., Platero, Biñan City, Laguna"};
let begun=0;const go=()=>{if(begun++)return;const s=document.createElement("script");s.src="assets/site.js?v="+window.PAGEV;document.body.append(s)};
const tel=s=>{const d=s.replace(/[^\d+]/g,"");return "tel:"+(d[0]==="+"?d:d[0]==="0"?"+63"+d.slice(1):d)};
// FAQ and info text: plain words, line breaks and [link](page.html) only.
const rich=t=>esc(t).split(/\n\s*\n/).map(p=>"<p>"+p.replace(/\[([^\]]+)\]\(((?:https?:\/\/|mailto:|tel:|[a-z-]+\.html)[^)\s]*)\)/g,'<a href="$2">$1</a>').replace(/\n/g,"<br>")+"</p>").join("");
const use=d=>{
 if(d.products.length)PRODUCTS.splice(0,PRODUCTS.length,...d.products.map(p=>{const n=p.boxes;return{id:p.id,boxes:n,name:n+(n===1?" box":" boxes"),type:"Capsules",price:+p.price,image:/^https:/.test(p.photo||"")?esc(p.photo):n>=12?"box-12.webp?v=2":n>=6?"box-6.webp?v=2":n>=3?"box-3.webp":"box-1.webp",featured:true,short:`Fiber Health Plus, ${n*100} capsules.`}}));
 VIDEOS.splice(0,VIDEOS.length,...d.videos.filter(v=>v.file).map(v=>({id:esc(v.id),file:esc(v.file),poster:esc(v.poster),title:esc(v.title),group:esc(v.grp),home:v.home})));
 const F=document.querySelector(".faq");if(F){F.querySelectorAll("details").forEach(e=>e.remove());F.insertAdjacentHTML("beforeend",d.faqs.map((f,i)=>`<details${i?"":" open"}><summary>${esc(f.q)}</summary>${rich(f.a)}</details>`).join(""))}
 const s=d.settings[0];if(!s)return;const N={...OLD,...s.contact},I=s.info||{};{const c=(I.cpr??"FR-4000012211735").trim(),d=I.cpr_until??"2026-08-06",v=/^\d{4}-\d\d-\d\d$/.test(d)?" (validity date: "+new Date(d+"T00:00:00").toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"})+")":"";window.FH_CPR=c&&v?"FDA Registration No. "+esc(c)+v:"";document.querySelectorAll("[data-cpr]").forEach(e=>{e.hidden=!window.FH_CPR;e.textContent=(c&&v?"FDA Registration No. "+c+v:"").replace("No. ","No. of Fiber Health Plus: ")})}window.FH_CHAT="https://m.me/"+encodeURIComponent(N.messenger);
 {const q=I.gcash_qr||"",n=(I.gcash_name||"").trim(),m=(I.gcash_no||"").trim();window.FH_GC=n&&m?{n:esc(n),m:esc(m),q:/^https:/.test(q)?esc(q):""}:null}
 window.FH_INFO=[["How to pay",I.payment],["Delivery time",I.delivery],["Damaged or wrong item",I.returns]].filter(x=>x[1]&&x[1].trim()).map(([t,x])=>`<details><summary>${t}</summary>${rich(x)}</details>`).join("");
 document.querySelectorAll("a[href]").forEach(a=>{const h=a.getAttribute("href");if(h===tel(OLD.mobile))a.href=tel(N.mobile);else if(h===tel(OLD.landline).replace("+6302","+632")||h==="tel:+63288081144")a.href=tel(N.landline.replace(/^\(0/,"+63").replace(")",""));else if(h==="mailto:"+OLD.email)a.href="mailto:"+N.email;else if(h==="https://m.me/"+OLD.messenger)a.href=window.FH_CHAT;else if(h===OLD.facebook&&/^https:\/\/(www\.)?facebook\.com\//.test(N.facebook))a.href=N.facebook});
 if(N.email!==OLD.email)document.querySelectorAll('a[href^="mailto:"]').forEach(a=>a.textContent=N.email);
 const R=[[OLD.mobile,N.mobile],[OLD.landline,N.landline],[OLD.address,N.address]].filter(x=>x[0]!==x[1]);
 if(R.length){const w=document.createTreeWalker(document.body,4);let t;while(t=w.nextNode())for(const[a,z]of R)if(t.data.includes(a))t.data=t.data.replaceAll(a,z)}};
if(!C.url||!C.key)return go();
const post=b=>fetch(C.url+"/rest/v1/rpc/place_order",{method:"POST",keepalive:true,headers:{apikey:C.key,"Content-Type":"application/json"},body:JSON.stringify(b)});
// If the database has not been updated for GCash yet, the order is still saved, with the payment in the note.
window.FH_RPC=b=>post(b).then(r=>{if(r.status!==404||!b.p_pay)return r;const{p_pay:p,...x}=b;x.p_note=("Payment: "+p+". "+(x.p_note||"")).slice(0,400);return post(x)});
const get=q=>fetch(C.url+"/rest/v1/"+q,{headers:{apikey:C.key},cache:"no-store"}).then(r=>{if(!r.ok)throw 0;return r.json()}),
 load=()=>Promise.all([get("products?select=id,boxes,price,photo&visible=is.true&order=boxes"),get("videos?select=id,title,grp,file,poster,home&visible=is.true&order=sort"),get("faqs?select=q,a&visible=is.true&order=sort"),get("settings?select=contact,info")]).then(([products,videos,faqs,settings])=>({products,videos,faqs,settings})),all=load();
let old,seen,last=Date.now();try{old=localStorage.getItem(K)}catch(e){}
const safe=d=>{try{use(d)}catch(e){console.error(e)}};
if(old){try{safe(JSON.parse(old))}catch(e){}go()}else setTimeout(go,2500);
all.then(d=>{const t=seen=JSON.stringify(d);let kept=1;try{localStorage.setItem(K,t)}catch(e){kept=0}
 if(!old){if(!begun)safe(d);go()}else if(t!==old&&kept)(window.FH_RELOAD||(()=>location.reload()))()}).catch(go);
// Coming back to an open tab also picks up what was just saved in the admin panel.
const again=()=>{if(document.hidden||!seen||Date.now()-last<3000||/checkout/.test(location.pathname))return;last=Date.now();load().then(d=>{const t=JSON.stringify(d);if(t===seen)return;seen=t;try{localStorage.setItem(K,t)}catch(e){return}(window.FH_RELOAD||(()=>location.reload()))()}).catch(()=>{})};
document.addEventListener("visibilitychange",again);addEventListener("focus",again);addEventListener("pageshow",e=>e.persisted&&again())})();
