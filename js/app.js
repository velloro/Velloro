/* =========================================================
   VELLORO · Lógica de la tienda
   ---------------------------------------------------------
   No necesitas tocar este archivo para el día a día:
   los datos viven en js/productos.js.

   Secciones:
   1. Utilidades (precios, fechas, guardado en el navegador)
   2. Tarjetas de producto y listas
   3. Páginas: inicio, categorías y producto
   4. Navegación (#inicio, #hombre, #p-<id>, etc.)
   5. Favoritos, menú, filtros
   6. Carrito y pedido por WhatsApp
   ========================================================= */
{
/* ---------- 1. Utilidades ---------- */
const $=s=>document.querySelector(s), app=$("#app");
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const mxn=n=>"$"+n.toLocaleString("es-MX")+" MXN";
const hoy=()=>{const d=new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")};
const MESES=["ene","feb","mar","abr","may","jun","jul","ago","sep","oct","nov","dic"];
const fechaTxt=f=>{const [y,m,d]=f.split("-");return +d+" "+MESES[m-1]};
const lz=p=>LANZAMIENTOS[p.marca];
const estado=p=>{const L=lz(p);if(!L)return "normal";const t=hoy();if(t<L.fecha)return "antes";if(!L.precios[p.tipo])return "normal";if(L.hasta&&t>L.hasta)return "normal";return "lanzamiento"};
const normal=(p,c)=>{const P=PRECIOS[p.tipo]||{};return P[c]??P.normal};
const conLz=p=>estado(p)!=="normal"&&lz(p).precios[p.tipo]!=null;
const precio=(p,c)=>conLz(p)?lz(p).precios[p.tipo]:normal(p,c);
const pedible=p=>estado(p)!=="antes"||TIENDA.antesDelLanzamiento==="preventa";
const visible=p=>estado(p)!=="antes"||TIENDA.antesDelLanzamiento!=="oculto";
const precioHTML=(p,c,card)=>{const e=estado(p),n=normal(p,c),v=precio(p,c);
  if(!conLz(p)){const ps=p.colores.map(x=>normal(p,x));return card&&Math.min(...ps)!==Math.max(...ps)?`Desde ${mxn(Math.min(...ps))}`:(card?mxn(n):`<b>${mxn(n)}</b>`)}
  return `<s>${mxn(n)}</s><b>${mxn(v)}</b>`+(card?"":` · precio de lanzamiento`)};
const etiqueta=p=>{const e=estado(p);return e==="antes"?(TIENDA.antesDelLanzamiento==="preventa"?`Preventa · ${fechaTxt(lz(p).fecha)}`:`Sale el ${fechaTxt(lz(p).fecha)}`):e==="lanzamiento"?"Lanzamiento":""};
const pick={};
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}};
const save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
let cart=load("tienda-carrito",[]), favs=load("tienda-favs",[]), q="", filt={color:[],tipo:[],marca:[]}, draft=null;
const byId=id=>PRODUCTOS.find(p=>p.id===id);
const VIS=()=>PRODUCTOS.filter(visible);

const ICO={heart:'<svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>',
wa:'<svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.4.6-.3.4c-.1.1-.3.3-.1.6.2.3.7 1.2 1.6 1.9 1 .9 1.9 1.2 2.2 1.3.3.1.4.1.6-.1l.8-1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.2.1.7-.1 1.3z"/></svg>',
ig:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" width="20" height="20"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8"/></svg>'};

const slug=c=>c.normalize("NFD").replace(/\p{Diacritic}/gu,"").toLowerCase();
function prenda(p,color,vista){return `<img src="img/${p.foto}-${slug(color)}-${vista+1}.jpg" alt="${esc(p.nombre)}, ${color}, ${vista?"espalda":"frente"}" loading="lazy">`}

/* ---------- 2. Tarjetas de producto ---------- */
function card(p){
  const on=favs.includes(p.id);
  const c=pick[p.id]||p.colores[0], et=etiqueta(p);
  return `<a class="card" href="#p-${p.id}"><div class="ph">${prenda(p,c,0)}</div>
  ${et?`<span class="badge">${et}</span>`:""}
  <button class="fav${on?" on":""}" data-fav="${p.id}" aria-label="Favorito" aria-pressed="${on}">${ICO.heart}</button>
  <div class="nm">${esc(p.nombre)}</div>
  <div class="pr">${precioHTML(p,c,1)}</div>
  ${p.colores.length>1?`<div class="dots">${p.colores.map(x=>`<button data-dot="${p.id}" data-col="${x}" class="${x===c?"on":""}" aria-label="Ver en ${x}"><i style="background:${COL[x]}"></i></button>`).join("")}</div>`:""}</a>`;
}
const grid=list=>list.length?`<div class="grid">${list.map(card).join("")}</div>`:`<p class="empty">No encontramos prendas con esos filtros.</p>`;
const searchBox=()=>`<label class="search"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg><input id="q" type="search" placeholder="Buscar productos" value="${esc(q)}" aria-label="Buscar productos"></label>`;
const match=p=>{const s=q.trim().toLowerCase();return !s||(p.nombre+" "+p.tipo).toLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu,"").includes(s.normalize("NFD").replace(/\p{Diacritic}/gu,""))};
const applyF=l=>l.filter(p=>(!filt.color.length||p.colores.some(c=>filt.color.includes(c)))&&(!filt.tipo.length||filt.tipo.includes(p.tipo))&&(!filt.marca.length||filt.marca.includes(p.marca)));

/* ---------- 3. Páginas ---------- */
function home(){
  const list=VIS().filter(match);
  app.innerHTML=searchBox()+(q?`<h2>Resultados</h2><div class="bar">${list.length} prendas</div>${grid(list)}`:
  `<a class="hero" href="#velloro-division"><img src="img/portada.jpg" alt="Something's coming: modelo de espaldas con la playera Desire Club Cartas"></a><h2>Destacados</h2><div class="bar"></div>${grid(VIS().filter(p=>p.destacado))}<a class="more" href="#todo" style="width:max-content">Ver todas las prendas</a>`);
  bindSearch();
}
function listing(cat){
  const V=VIS();let list=cat==="favoritos"?V.filter(p=>favs.includes(p.id)):cat==="todo"?V:cat.startsWith("velloro")?V.filter(p=>slug(p.marca).replace(/ /g,"-")===cat):V.filter(p=>p.cat.includes(cat));
  if(!list.length){app.innerHTML=`<h1>${CATS[cat]}</h1><p class="empty">${cat==="favoritos"?"Aún no guardas favoritos. Toca el corazón en cualquier prenda.":"Pronto habrá productos en esta categoría."}</p>`;return}
  const shown=applyF(list).filter(match), nf=filt.color.length+filt.tipo.length+filt.marca.length;
  app.innerHTML=searchBox()+(cat==="velloro-division"?`<div class="bbanner"><img src="img/logo-division-banner.jpg" alt="Velloro Division"></div>`:"")+`<h1>${CATS[cat]}</h1><div class="bar"><span>${shown.length} prendas</span><button class="pill" id="openF">Filtrar${nf?` (${nf})`:""}</button></div>${grid(shown)}`;
  bindSearch(); $("#openF").onclick=()=>openFilter(list);
}
function bindSearch(){const i=$("#q");if(!i)return;i.oninput=()=>{q=i.value;clearTimeout(i.t);i.t=setTimeout(()=>{route();const n=$("#q");n.focus();n.setSelectionRange(q.length,q.length)},200)}}

function product(p){
  const st={color:pick[p.id]||p.colores[0],talla:p.tallas.length===1?p.tallas[0]:null};
  const cat=slug(p.marca).replace(/ /g,"-");
  const draw=()=>{
    const on=favs.includes(p.id);
    app.innerHTML=`<button class="back" onclick="history.length>1?history.back():location.hash='inicio'">← Volver</button>
    <div class="crumb"><a href="#inicio">Inicio</a> / <a href="#${cat}">${CATS[cat]}</a> / ${esc(p.tipo)}</div>
    <div class="pd"><div><div class="gal" id="gal">${[0,1].map(v=>`<div class="ph">${prenda(p,st.color,v)}</div>`).join("")}</div><div class="gdots" id="gd"><i class="on"></i><i></i></div></div>
    <div><div class="brand">${esc(p.marca)}</div>
    <div style="display:flex;justify-content:space-between;gap:10px"><h1>${esc(p.nombre)}</h1><button class="fav${on?" on":""}" style="position:static" data-fav="${p.id}" aria-label="Favorito">${ICO.heart}</button></div>
    <div class="pr" id="pp">${precioHTML(p,st.color)}</div>
    <div class="pr" id="pc">Color: ${esc(st.color)}</div>
    <div class="sw" style="margin-top:10px">${p.colores.map(c=>`<button data-c="${c}" class="${c===st.color?"on":""}" aria-label="${c}"><span style="background:${COL[c]}"></span></button>`).join("")}</div>
    <div class="lbl"><span>Talla</span>${p.tipo!=="Gorra"?`<button id="og">Guía de tallas</button>`:""}</div>
    <div class="sz">${p.tallas.map(t=>`<button data-t="${t}" class="${t===st.talla?"on":""}" ${t==="Única"?'style="width:auto;padding:0 16px"':""}>${t}</button>`).join("")}</div>
    <div class="err" id="err"></div>
    ${estado(p)==="antes"?`<p class="soon">${TIENDA.antesDelLanzamiento==="preventa"?"Preventa · lanzamiento el":"Lanzamiento el"} ${fechaTxt(lz(p).fecha)}</p>`:""}
    <button class="add" id="add" ${pedible(p)?"":"disabled"}>${pedible(p)?(estado(p)==="antes"?"Apartar en preventa":"Agregar al carrito"):`Disponible el ${fechaTxt(lz(p).fecha)}`}</button>
    <details open><summary>Descripción</summary><p>${esc(p.desc)}</p></details>
    ${p.det?`<details><summary>Material y detalles</summary><p>${esc(p.det)}</p></details>`:""}</div></div>
    <h2>También te puede gustar</h2>${grid(VIS().filter(x=>x.id!==p.id&&x.cat.some(c=>p.cat.includes(c))).slice(0,4))}`;
    app.querySelectorAll("[data-c]").forEach(b=>b.onclick=()=>{
      st.color=pick[p.id]=b.dataset.c;
      $("#gal").querySelectorAll("img").forEach((im,v)=>{im.outerHTML=prenda(p,st.color,v)});
      app.querySelectorAll("[data-c]").forEach(x=>x.classList.toggle("on",x===b));
      $("#pc").textContent="Color: "+st.color;$("#pp").innerHTML=precioHTML(p,st.color);
    });
    app.querySelectorAll("[data-t]").forEach(b=>b.onclick=()=>{st.talla=b.dataset.t;app.querySelectorAll("[data-t]").forEach(x=>x.classList.toggle("on",x===b));$("#err").textContent=""});
    const g=$("#gal");g.onscroll=()=>{const i=Math.round(g.scrollLeft/g.clientWidth);$("#gd").querySelectorAll("i").forEach((d,k)=>d.classList.toggle("on",k===i))};
    $("#og")&&($("#og").onclick=()=>open("g"));
    $("#add").onclick=()=>{
      if(!pedible(p))return;
      if(!st.talla){$("#err").textContent="Selecciona una talla.";return}
      const ex=cart.find(l=>l.id===p.id&&l.color===st.color&&l.talla===st.talla);
      ex?ex.n++:cart.push({id:p.id,color:st.color,talla:st.talla,n:1});
      save("tienda-carrito",cart);renderCart();toast("Agregado al carrito");
    };
  };
  draw();
}

/* ---------- 4. Navegación ---------- */
function route(){
  const h=decodeURIComponent(location.hash.slice(1))||"inicio";
  if(h.startsWith("p-")&&byId(h.slice(2))&&visible(byId(h.slice(2)))) product(byId(h.slice(2)));
  else if(CATS[h]&&h!=="inicio") listing(h);
  else home();
  close();
}
addEventListener("hashchange",()=>{filt={color:[],tipo:[],marca:[]};route();scrollTo(0,0)});

/* ---------- 5. Favoritos, menú y filtros ---------- */
document.addEventListener("click",e=>{
  const b=e.target.closest("[data-fav]");if(!b)return;
  e.preventDefault();e.stopPropagation();
  const id=b.dataset.fav;favs=favs.includes(id)?favs.filter(x=>x!==id):[...favs,id];save("tienda-favs",favs);
  if(location.hash==="#favoritos")route();else{b.classList.toggle("on");b.setAttribute("aria-pressed",b.classList.contains("on"))}
});

document.addEventListener("click",e=>{
  const b=e.target.closest("[data-dot]");if(!b)return;
  e.preventDefault();e.stopPropagation();
  const p=byId(b.dataset.dot),c=b.dataset.col;pick[p.id]=c;
  const card=b.closest(".card");card.querySelector(".ph").innerHTML=prenda(p,c,0);
  card.querySelector(".pr").innerHTML=precioHTML(p,c,0).replace(" · precio de lanzamiento","").replace(/<\/?b>(?=\$)/,"");
  card.querySelectorAll("[data-dot]").forEach(x=>x.classList.toggle("on",x===b));
});

/* paneles */
const open=k=>document.body.classList.add(k+"-open");
const close=()=>document.body.classList.remove("m-open","c-open","f-open","g-open");
$("#openMenu").onclick=()=>open("m");$("#openCart").onclick=()=>open("c");$("#scrim").onclick=close;
document.querySelectorAll("[data-close]").forEach(b=>b.onclick=close);
addEventListener("keydown",e=>{if(e.key==="Escape")close()});

$("#nav").innerHTML=`<a href="#inicio">Inicio</a>`+["hombre","mujer"].map(c=>`<button class="sec" data-sec="${c}">${CATS[c]}<span>⌄</span></button><div class="sub" id="s-${c}"><a href="#${c}">Ver todo</a>${[...new Set(VIS().filter(p=>p.cat.includes(c)).map(p=>p.tipo))].map(t=>`<a href="#${c}" data-tipo="${t}">${t}s</a>`).join("")}</div>`).join("")+`<button class="sec" data-sec="marcas">Marcas<span>⌄</span></button><div class="sub" id="s-marcas"><div class="brands"><a href="#velloro"><span><img src="img/logo.png" alt=""></span>Velloro</a><a href="#velloro-division"><span><img class="vd" src="img/logo-division.jpg" alt=""></span>Velloro Division</a></div></div><a href="#accesorios">Accesorios</a><a href="#favoritos">Favoritos</a>`;
$("#nav").addEventListener("click",e=>{
  const s=e.target.closest("[data-sec]");if(s){$("#s-"+s.dataset.sec).classList.toggle("open");return}
  const t=e.target.closest("[data-tipo]");
  if(t){e.preventDefault();const h=t.getAttribute("href");if(location.hash!==h)location.hash=h;setTimeout(()=>{filt={color:[],tipo:[t.dataset.tipo],marca:[]};route()},0)}
});

/* filtros */
let fList=[];
function openFilter(list){fList=list;draft=JSON.parse(JSON.stringify(filt));drawF();open("f")}
function drawF(){
  const colors=[...new Set(fList.flatMap(p=>p.colores))], tipos=[...new Set(fList.map(p=>p.tipo))], marcas=[...new Set(fList.map(p=>p.marca))];
  $("#fbody").innerHTML=`<div class="fsec"><h4>Color</h4><div class="chips">${colors.map(c=>`<button data-fc="${c}" class="${draft.color.includes(c)?"on":""}"><i style="background:${COL[c]}"></i>${c}</button>`).join("")}</div></div>
  ${marcas.length>1?`<div class="fsec"><h4>Marca</h4><div class="chips">${marcas.map(m=>`<button data-fm="${m}" class="${draft.marca.includes(m)?"on":""}">${m}</button>`).join("")}</div></div>`:""}<div class="fsec"><h4>Tipo de prenda</h4><div class="chips">${tipos.map(t=>`<button data-ft="${t}" class="${draft.tipo.includes(t)?"on":""}">${t}</button>`).join("")}</div></div>`;
  const cnt=fList.filter(p=>(!draft.color.length||p.colores.some(c=>draft.color.includes(c)))&&(!draft.tipo.length||draft.tipo.includes(p.tipo))&&(!draft.marca.length||draft.marca.includes(p.marca))).length;
  $("#fapply").textContent=`Ver ${cnt} prendas`;
  $("#fbody").querySelectorAll("[data-fc]").forEach(b=>b.onclick=()=>{tog(draft.color,b.dataset.fc);drawF()});
  $("#fbody").querySelectorAll("[data-fm]").forEach(b=>b.onclick=()=>{tog(draft.marca,b.dataset.fm);drawF()});
  $("#fbody").querySelectorAll("[data-ft]").forEach(b=>b.onclick=()=>{tog(draft.tipo,b.dataset.ft);drawF()});
}
const tog=(a,v)=>{const i=a.indexOf(v);i<0?a.push(v):a.splice(i,1)};
$("#fclear").onclick=()=>{draft={color:[],tipo:[],marca:[]};drawF()};
$("#fapply").onclick=()=>{filt=draft;route()};

/* ---------- 6. Carrito y pedido por WhatsApp ---------- */
let cliente=load("tienda-cliente",{nombre:"",nota:""});
function waLink(){
  const lines=cart.map((l,i)=>{const p=byId(l.id);return `${i+1}. ${p.nombre}\n   Color: ${l.color} · Talla: ${l.talla} · Cantidad: ${l.n}\n   ${mxn(precio(p,l.color)*l.n)}`+(estado(p)==="antes"?" (preventa)":"")});
  const total=cart.reduce((s,l)=>s+precio(byId(l.id),l.color)*l.n,0);
  let t=`¡Hola! Quiero hacer este pedido en ${TIENDA.nombre}:\n\n${lines.join("\n\n")}\n\nTotal: ${mxn(total)}`;
  if(cliente.nombre.trim())t+=`\n\nNombre: ${cliente.nombre.trim()}`;
  if(cliente.nota.trim())t+=`\nNota: ${cliente.nota.trim()}`;
  return "https://wa.me/"+TIENDA.whatsapp+"?text="+encodeURIComponent(t);
}
function renderCart(){
  cart=cart.filter(l=>byId(l.id)&&pedible(byId(l.id))&&byId(l.id).colores.includes(l.color));
  const n=cart.reduce((s,l)=>s+l.n,0);$("#cnt").textContent=n||"";
  if(!cart.length){$("#lines").innerHTML=`<p class="empty">Tu carrito está vacío.</p>`;$("#cfoot").innerHTML="";return}
  $("#lines").innerHTML=cart.map((l,i)=>{const p=byId(l.id);return `<div class="li"><a class="ph" href="#p-${p.id}">${prenda(p,l.color,0)}</a>
  <div><div class="nm" style="margin-top:0">${esc(p.nombre)}</div><small>${esc(l.color)} · Talla ${esc(l.talla)}</small><small>${mxn(precio(p,l.color))}</small>
  <div class="qty"><button data-q="${i}" data-d="-1" aria-label="Menos">−</button><span>${l.n}</span><button data-q="${i}" data-d="1" aria-label="Más">+</button></div></div>
  <button class="rm" data-rm="${i}">Quitar</button></div>`}).join("");
  const total=cart.reduce((s,l)=>s+precio(byId(l.id),l.color)*l.n,0);
  $("#cfoot").innerHTML=`<div class="tot"><span>Total</span><b style="font-weight:500">${mxn(total)}</b></div>
  <input id="cn" placeholder="Tu nombre (opcional)" value="${esc(cliente.nombre)}" aria-label="Tu nombre">
  <textarea id="cnote" rows="2" placeholder="Nota: ciudad, entrega, etc. (opcional)" aria-label="Nota">${esc(cliente.nota)}</textarea>
  <a class="wa" id="wa" href="${waLink()}" target="_blank" rel="noopener">${ICO.wa}Enviar pedido por WhatsApp</a>
  <p class="note">Se abre WhatsApp con tu pedido escrito. Ahí acordamos pago y entrega.</p>`;
  const upd=()=>{cliente={nombre:$("#cn").value,nota:$("#cnote").value};save("tienda-cliente",cliente);$("#wa").href=waLink()};
  $("#cn").oninput=upd;$("#cnote").oninput=upd;
}
$("#lines").addEventListener("click",e=>{
  const q2=e.target.closest("[data-q]"),r=e.target.closest("[data-rm]");
  if(q2){const l=cart[q2.dataset.q];l.n=Math.max(1,l.n+ +q2.dataset.d)}
  else if(r)cart.splice(+r.dataset.rm,1);else return;
  save("tienda-carrito",cart);renderCart();
});
const toast=t=>{const el=$("#toast");el.textContent=t;el.classList.add("show");clearTimeout(el.t);el.t=setTimeout(()=>el.classList.remove("show"),1800)};

/* datos de contacto */
const wa="https://wa.me/"+TIENDA.whatsapp;
$("#mwa").href=wa;$("#mwa").target="_blank";$("#mwa").innerHTML=ICO.wa.replace("<svg",'<svg width="20" height="20" fill="currentColor"')+esc(TIENDA.whatsappTexto);
$("#mig").href="https://instagram.com/"+TIENDA.instagram;$("#mig").target="_blank";$("#mig").innerHTML=ICO.ig+"@"+esc(TIENDA.instagram);
$("#fwa").href=wa;$("#fwa").target="_blank";

renderCart();route();
}
