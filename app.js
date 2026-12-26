const T = {
  fr:{promo:{cheveux:["INTENSIVE REPAIR","Le duo cheveux","Shampooing et masque Dr. C. Tuna"],parfums:["PARFUMS","Pour elle & pour lui","Her Passion et His Power"],corps:["MASSAGE","Gels de massage","Marron d’Inde et Paprika & Chili"]},see2:"Découvrir",all2:"Tous nos produits",how:"Comment commander ?",steps:["Choisissez vos produits","Remplissez vos coordonnées","Envoyez la commande sur WhatsApp"],help:"Une question ?",helpsub:"Écrivez-nous sur WhatsApp",chat:"Nous contacter",home:"Accueil",products:"Produits",fav:"Favoris",cart:"Panier",search:"Rechercher un produit...",new:"NOUVELLE COLLECTION",title:"Douceur<br>à l’Huile d’Argan",sub:"Soins et parfums",cta:"J’en profite",cheveux:"Cheveux",corps:"Corps",dents:"Dentaire",ask:"Prix sur demande",parfums:"Parfums",all:"Tous",best:"Nos Soins Préférés",see:"Tout voir",count:"produits",sort:"Trier",low:"Prix croissant",high:"Prix décroissant",mine:"Mon Panier",subt:"Sous-total",ship:"Livraison",calc:"À calculer",total:"Total",order:"Commander",cod:"Paiement<br>à la livraison",maroc:"Livraison<br>partout au Maroc",auth:"Produits<br>authentiques",empty:"Votre panier est vide",nofav:"Aucun favori pour le moment",none:"Aucun produit trouvé",shop:"Voir les produits",name:"Nom complet",phone:"Téléphone",city:"Ville",addr:"Adresse",send:"Envoyer par WhatsApp",prep:"Préparer la commande",copy:"Copier la commande",copied:"Copié",notsent:"La commande n’est pas encore envoyée."},
  ar:{promo:{cheveux:["INTENSIVE REPAIR","ثنائي العناية بالشعر","شامبوان و ماسك Dr. C. Tuna"],parfums:["العطور","ليها و ليه","Her Passion و His Power"],corps:["المساج","جل المساج","القسطل الهندي و الفلفل الحار"]},see2:"اكتشف",all2:"جميع منتجاتنا",how:"كيفاش تطلب؟",steps:["ختار المنتجات","عمر المعلومات ديالك","صيفط الطلبية فالواتساب"],help:"عندك شي سؤال؟",helpsub:"تواصل معانا فالواتساب",chat:"راسلنا",home:"الرئيسية",products:"المنتجات",fav:"المفضلة",cart:"السلة",search:"قلب على منتوج...",new:"تشكيلة جديدة",title:"نعومة<br>بزيت الأركان",sub:"العناية و العطور",cta:"استافد دابا",cheveux:"الشعر",corps:"الجسم",dents:"الأسنان",ask:"الثمن عند الطلب",parfums:"العطور",all:"الكل",best:"منتجاتنا المفضلة",see:"شوف الكل",count:"منتج",sort:"ترتيب",low:"الثمن من الأقل",high:"الثمن من الأعلى",mine:"سلتي",subt:"المجموع الفرعي",ship:"التوصيل",calc:"يتحسب من بعد",total:"المجموع",order:"طلب دابا",cod:"الدفع<br>عند الاستلام",maroc:"التوصيل<br>لجميع المدن",auth:"منتجات<br>أصلية",empty:"السلة خاوية",nofav:"مازال ما عندك حتى مفضلة",none:"ما لقينا حتى منتج",shop:"شوف المنتجات",name:"الاسم الكامل",phone:"الهاتف",city:"المدينة",addr:"العنوان",send:"صيفط فالواتساب",prep:"وجد الطلبية",copy:"نسخ الطلبية",copied:"تنسخات",notsent:"الطلبية مازال ما تصيفطاتش."}
};
const I = {
  home:'<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"/><path data-hole d="M9.5 21v-6h5v6"/>',
  products:'<rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.5"/>',
  fav:'<path d="M12 20.5C10 19 3 14.2 3 8.8A4.8 4.8 0 0 1 12 6.5a4.8 4.8 0 0 1 9 2.3c0 5.4-7 10.2-9 11.7z"/>',
  cart:'<path d="M5.5 8h13l1.2 11.3a1.500 1.500 0 0 1-1.500 1.700H5.800a1.500 1.500 0 0 1-1.500-1.700z"/><path d="M8.5 10.500V7a3.500 3.500 0 0 1 7 0v3.500" fill="none"/>',
  search:'<circle cx="10.500" cy="10.500" r="7"/><path d="m20.500 20.500-5-5"/>',
  trash:'<path d="M4 6.5h16M9 6.5V4.500a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M6 6.500l1 13a1.500 1.500 0 0 0 1.500 1.500h7a1.500 1.500 0 0 0 1.500-1.500l1-13M10 10.500v6M14 10.500v6"/>',
  shield:'<path d="M12 3 4.500 6v5.500c0 4.600 3.200 8 7.500 9.500 4.300-1.500 7.500-4.900 7.500-9.500V6z"/><path d="m8.800 11.800 2.300 2.300 4.200-4.300"/>',
  truck:'<path d="M2.500 6h11.500v10.500H9.500M14 9.500h4l3.500 4v3h-2M5 16.500H2.500V6"/><circle cx="7.200" cy="17" r="2.200"/><circle cx="17.200" cy="17" r="2.200"/>',
  leaf:'<path d="M6 18C3.500 10 8.500 4.500 20 4c0 11-6 17-14 14zM3.500 20.500C7 15 10.500 12 15 9.500"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  arrow:'<path d="M4 12h16m-6-6 6 6-6 6"/>',
  chevron:'<path d="m9 5 7 7-7 7"/>',
  sort:'<path d="M3 8h10m6 0h2M3 16h2m6 0h10"/><circle cx="16" cy="8" r="2.500"/><circle cx="8" cy="16" r="2.500"/>'
};
const icon = (n,c="") => `<svg class="${c}" viewBox="0 0 24 24" aria-hidden="true">${I[n]}</svg>`;
const $ = s => document.querySelector(s);
const load = (k,d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d } catch { return d } };
const save = (k,v) => { try { localStorage.setItem(k, JSON.stringify(v)) } catch {} };
let lang = load("lang","fr"), cart = load("cart",{}), favs = load("favs",[]);
let page = "home", cat = "all", sort = "", q = "", checkout = false;
const t = k => T[lang][k];
const mad = n => `${n} ${lang === "ar" ? "درهم" : "MAD"}`;
const pr = n => n == null ? t("ask") : mad(n);
const unpriced = () => items().some(([id]) => find(id).price == null);
const totalText = () => unpriced() ? t("calc") : mad(sum());
const find = id => PRODUCTS.find(p => p.id === id);
const items = () => Object.entries(cart).filter(([id]) => find(id));
const count = () => items().reduce((s,[,n]) => s+n, 0);
const sum = () => items().reduce((s,[id,n]) => s+find(id).price*n, 0);

function card(p){
  return `<article class="card"><img src="${p.img}" alt="${p[lang][0]}">
  ${p.old ? `<span class="off">-${Math.floor((1-p.price/p.old)*100)}%</span>` : ""}
  <button class="fav ${favs.includes(p.id)?"on":""}" data-fav="${p.id}" aria-label="${t("fav")}">${icon("fav")}</button>
  <div class="info"><div class="name">${p[lang][0]}<br>${p[lang][1]}</div>
  <div class="row"><span class="price">${pr(p.price)}${p.old?`<s>${mad(p.old)}</s>`:""}</span>
  <button class="add" data-add="${p.id}" aria-label="+">${icon("plus")}</button></div></div></article>`;
}
function grid(list, emptyText){
  return list.length ? `<div class="grid">${list.map(card).join("")}</div>` : `<div class="empty">${emptyText}</div>`;
}
function filtered(){
  let l = PRODUCTS.filter(p => (cat==="all" || p.cat.includes(cat)) && [...p.fr,...p.ar].join(" ").toLowerCase().includes(q.toLowerCase()));
  if (sort) l.sort((a,b) => sort==="low" ? a.price-b.price : b.price-a.price);
  return l;
}
const promo = (k, img) => { const [tag,title,sub] = t("promo")[k]; return `<button class="promo ${k}" data-cat="${k}"><span><small>${tag}</small><strong>${title}</strong><em>${sub}</em><b>${t("see2")} ${icon("arrow","flip")}</b></span><img src="${img}" alt="" loading="lazy"></button>`; };
const trust = () => `<div class="trust band">${[["shield","cod"],["truck","maroc"],["leaf","auth"]].map(([i,k])=>`<div>${icon(i)}<span>${t(k)}</span></div>`).join("")}</div>`;
const cats = ["cheveux","corps","parfums","dents"];
const views = {
  home: () => `${lang === "fr"
      ? `<button class="banner" data-go="products" aria-label="Nouvelle collection : Douceur à l’Huile d’Argan, dès 59 MAD. Découvrir"><img src="images/banner.jpg" alt=""></button>`
      : `<section class="hero"><div><small>${t("new")}</small><h1>${t("title")}</h1><p>${t("sub")}</p><button class="btn" data-go="products">${t("cta")} ${icon("arrow","flip")}</button></div><img src="images/banner-ar.jpg" alt=""></section>`}
    <div class="cats">${cats.map(c=>`<button data-cat="${c}"><img src="images/cat-${c}.jpg" alt="">${t(c)}</button>`).join("")}</div>
    <div class="head"><h2>${t("best")}</h2><button data-go="products">${t("see")} ${icon("chevron","flip")}</button></div>
    ${grid(["shampooing-repair","her-passion","gel-marron","dentifrice"].map(find).filter(Boolean), t("none"))}
    ${trust()}
    <div class="promos">${promo("cheveux","images/duo-cheveux.jpg")}${promo("parfums","images/duo-parfums.jpg")}${promo("corps","images/gel-paprika.jpg")}</div>
    <div class="head"><h2>${t("all2")}</h2><button data-go="products">${t("see")} ${icon("chevron","flip")}</button></div>
    <div class="rail">${PRODUCTS.map(card).join("")}</div>
    <section class="steps"><h2>${t("how")}</h2><ol>${t("steps").map((s,i)=>`<li><i>${i+1}</i>${s}</li>`).join("")}</ol></section>
    ${WHATSAPP ? `<section class="help"><h2>${t("help")}</h2><p>${t("helpsub")}</p><a class="btn" target="_blank" rel="noopener" href="https://wa.me/${WHATSAPP}">${t("chat")}</a></section>` : ""}
    <footer><img src="images/logo.png" alt="FATIMA STORE"><span>© ${new Date().getFullYear()} FATIMA STORE</span></footer>`,
  products: () => { const l = filtered(); return `<div class="chips">${["all",...cats].map(c=>`<button class="${cat===c?"on":""}" data-cat="${c}">${t(c)}</button>`).join("")}</div>
    <div class="head"><span>${l.length} ${t("count")}</span><label class="sort">${icon("sort")}<select id="sort" aria-label="${t("sort")}"><option value="">${t("sort")}</option><option value="low" ${sort==="low"?"selected":""}>${t("low")}</option><option value="high" ${sort==="high"?"selected":""}>${t("high")}</option></select></label></div>${grid(l, t("none"))}` },
  fav: () => `<div class="head"><h2>${t("fav")}</h2></div>${grid(PRODUCTS.filter(p=>favs.includes(p.id)), t("nofav"))}`,
  cart: () => {
    if (!count()) return `<div class="empty">${t("empty")}<br><button class="btn" data-go="products">${t("shop")}</button></div>`;
    return `<div class="head"><h1>${t("mine")} <small>(${count()})</small></h1><button data-clear aria-label="×">${icon("trash")}</button></div>
    ${items().map(([id,n])=>{const p=find(id); return `<div class="line"><img src="${p.img}" alt=""><div><h2>${p[lang][0]}</h2><div>${p[lang][1]}</div><div class="price">${pr(p.price)}</div></div>
    <div class="side"><div class="qty"><button data-qty="${id}" data-d="-1">−</button>${n}<button data-qty="${id}" data-d="1">+</button></div><button data-del="${id}" aria-label="×">${icon("trash")}</button><span class="price">${p.price==null?"":mad(p.price*n)}</span></div></div>`}).join("")}
    <div class="total"><div><span>${t("subt")}</span><span>${totalText()}</span></div><div><span>${t("ship")}</span><span>${t("calc")}</span></div><div class="big"><span>${t("total")}</span><span>${totalText()}</span></div></div>
    ${checkout ? `<form id="order"><input name="name" placeholder="${t("name")}" required><input name="phone" type="tel" placeholder="${t("phone")}" required><input name="city" placeholder="${t("city")}" required><input name="addr" placeholder="${t("addr")}" required><button class="btn wide">${WHATSAPP?t("send"):t("prep")}</button></form><div id="result"></div>`
      : `<button class="btn wide" data-checkout>${t("order")} ${icon("arrow","flip")} ${icon("cart")}</button>`}
    <div class="trust">${[["shield","cod"],["truck","maroc"],["leaf","auth"]].map(([i,k])=>`<div>${icon(i)}${t(k)}</div>`).join("")}</div>`;
  }
};
function render(){
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  $("#view").innerHTML = views[page]();
  $("#searchbox").hidden = page === "cart" || page === "fav";
  $("#q").placeholder = t("search");
  const badge = count() ? `<span class="badge">${count()}</span>` : "";
  $(".bag").innerHTML = icon("cart") + badge;
  $("#nav").innerHTML = ["home","products","fav","cart"].map(p=>`<button class="${page===p?"on":""}" data-go="${p}"><span class="ic">${icon(p)}${p==="cart"?badge:""}</span>${t(p)}</button>`).join("");
  document.querySelectorAll("[data-lang]").forEach(b => b.classList.toggle("on", b.dataset.lang===lang));
}
document.addEventListener("click", e => {
  const b = e.target.closest("button,a"); if (!b) return;
  const d = b.dataset;
  if (d.go){ e.preventDefault(); page=d.go; checkout=false; if(d.go==="products") cat="all"; scrollTo(0,0) }
  else if (d.cat){ cat=d.cat; page="products" }
  else if (d.lang){ lang=d.lang; save("lang",lang) }
  else if (d.add) cart[d.add]=(cart[d.add]||0)+1;
  else if (d.qty){ cart[d.qty]+=+d.d; if(cart[d.qty]<1) delete cart[d.qty] }
  else if (d.del) delete cart[d.del];
  else if ("clear" in d) cart={};
  else if (d.fav) favs = favs.includes(d.fav) ? favs.filter(x=>x!==d.fav) : [...favs,d.fav];
  else if ("checkout" in d) checkout=true;
  else return;
  save("cart",cart); save("favs",favs); render();
});
$("#q").addEventListener("input", e => { q=e.target.value; page="products"; cat="all"; render() });
document.addEventListener("change", e => { if(e.target.id==="sort"){ sort=e.target.value; render() } });
document.addEventListener("submit", e => {
  e.preventDefault();
  const f = new FormData(e.target);
  const msg = ["FATIMA STORE", ...items().map(([id,n])=>`- ${find(id)[lang].join(" ")} × ${n} ${find(id).price==null?"":"= "+mad(find(id).price*n)}`), `${t("total")}: ${totalText()}`, "",
    ...["name","phone","city","addr"].map(k=>`${t(k)}: ${f.get(k)}`)].join("\n");
  const url = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;
  $("#result").innerHTML = `<p>${t("notsent")}</p>` + (WHATSAPP
    ? `<a class="btn wide" target="_blank" rel="noopener" href="${url}">${t("send")}</a>`
    : `<textarea class="msg" readonly></textarea><button type="button" class="btn wide" id="copy">${t("copy")}</button>`);
  const area = $("#result textarea");
  if (area){ area.value = msg; $("#copy").onclick = ev => { ev.stopPropagation(); area.select(); navigator.clipboard?.writeText(msg).then(()=>ev.target.textContent=t("copied")).catch(()=>{}) } }
});
$("#searchicon").innerHTML = icon("search");
render();
