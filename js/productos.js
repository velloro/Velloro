/* =========================================================
   VELLORO · Datos de la tienda
   ---------------------------------------------------------
   Este es el ÚNICO archivo que necesitas tocar para:
   - cambiar el número de WhatsApp o el Instagram
   - cambiar precios normales o de lanzamiento
   - agregar, quitar o editar prendas

   Para agregar una prenda:
   1. Sube sus fotos a la carpeta img/ con este nombre:
        <foto>-<color>-1.jpg  (frente)
        <foto>-<color>-2.jpg  (espalda)
      Ejemplo: playera-ds-negro-1.jpg y playera-ds-negro-2.jpg
      (el color va en minúsculas y sin acentos)
   2. Copia una línea de PRODUCTOS (abajo) y cambia sus datos.
   ========================================================= */

const TIENDA = {
  nombre: "VELLORO",
  whatsapp: "5213338467811",           // número con lada de país, sin + ni espacios
  whatsappTexto: "33 3846 7811",
  // Antes de la fecha de lanzamiento: "visible" (se ve, no se puede pedir), "preventa" (se puede pedir) u "oculto"
  antesDelLanzamiento: "preventa",
  instagram: "velloro.mx",
};
const COL = {Negro:"#151515",Blanco:"#f7f7f7",Gris:"#555",Beige:"#d9cdb4","Azul marino":"#1d2840"};
/* Precio normal por tipo (y por color cuando cambia) */
const PRECIOS = {
  Playera: {normal:799, Gris:959},
  Hoodie: {normal:1399},
  "Suéter": {normal:1499},
  "Quarter zip": {normal:1399},
};
/* Lanzamientos por marca: fecha (año-mes-día), hasta (vacío = sin fin) y precios de lanzamiento por tipo */
const LANZAMIENTOS = {
  "Velloro Division": {fecha:"2026-12-18", hasta:"", precios:{Playera:600, Hoodie:949}},
  "Velloro": {fecha:"2027-01-22", hasta:"", precios:{Playera:700, "Suéter":1100, Hoodie:949}},
};
/* Fotos en img/: <foto>-<color>-1.jpg (frente) y -2.jpg (espalda) */
const T=["S","M","L","XL"], VD="Velloro Division", ALL=["hombre","mujer"];
const PRODUCTOS = [
  {id:"hoodie-follow-your-desire",foto:"hoodie-fyd",nombre:"Hoodie Follow Your Desire",marca:VD,tipo:"Hoodie",cat:ALL,colores:["Negro"],tallas:T,destacado:1,desc:"Hoodie oversize negro con parche Desire al pecho. En la espalda, «Follow Your Desire» con globo terráqueo y la leyenda Worldwide."},
  {id:"playera-ds",foto:"playera-ds",nombre:"Playera DS",marca:VD,tipo:"Playera",cat:ALL,colores:["Negro","Gris"],tallas:T,destacado:1,desc:"Playera oversize con logo Desire y texto «Desire Club, for the few, dream big, built to inspire» al frente. En la espalda, las iniciales DS rodeadas de estrellas."},
  {id:"playera-desire-club-cartas",foto:"playera-cartas",nombre:"Playera Desire Club Cartas",marca:VD,tipo:"Playera",cat:ALL,colores:["Negro","Gris","Blanco"],tallas:T,destacado:1,desc:"Playera oversize con gráfico de cartas, fichas y «Desire Club» pequeño al pecho y en grande en la espalda."},
  {id:"hoodie-desire-club",foto:"hoodie-club",nombre:"Hoodie Desire Club",marca:VD,tipo:"Hoodie",cat:ALL,colores:["Negro"],tallas:T,destacado:1,desc:"Hoodie oversize negro con «Desire Club» y estrella al frente, y «Desire Club» en arco sobre la espalda."},
  {id:"playera-follow-your-desire",foto:"playera-fyd",nombre:"Playera Follow Your Desire",marca:VD,tipo:"Playera",cat:ALL,colores:["Negro","Gris"],tallas:T,desc:"Playera oversize con logo Desire al frente y el gráfico «Follow Your Desire» con globo terráqueo en la espalda."},
  {id:"playera-estrella",foto:"playera-estrella",nombre:"Playera Estrella",marca:VD,tipo:"Playera",cat:ALL,colores:["Negro","Gris"],tallas:T,desc:"Playera oversize con estrella pequeña al pecho y una estrella grande con órbita en la espalda."},
  {id:"playera-everything-is-possible",foto:"playera-eip",nombre:"Playera Everything Is Possible",marca:VD,tipo:"Playera",cat:ALL,colores:["Negro","Gris","Blanco"],tallas:T,desc:"Playera oversize con «Everything is possible» y «Desire Club» al frente, y la frase en letra manuscrita a lo ancho de la espalda."},
  {id:"hoodie-desire-club-cartas",foto:"hoodie-cartas",nombre:"Hoodie Desire Club Cartas",marca:VD,tipo:"Hoodie",cat:ALL,colores:["Negro"],tallas:T,desc:"Hoodie oversize negro con el gráfico de cartas y fichas «Desire Club» en tono sobre tono, al pecho y en la espalda."},
  {id:"playera-basica-velloro",foto:"playera-basica",nombre:"Playera básica con el logotipo Velloro",marca:"Velloro",tipo:"Playera",cat:ALL,colores:["Negro","Blanco"],tallas:T,desc:"Playera de corte clásico con el logotipo de Velloro pequeño al pecho. Espalda lisa."},
  {id:"quarter-zip-velloro",foto:"quarter-zip",nombre:"Suéter quarter zip con el logotipo Velloro",marca:"Velloro",tipo:"Quarter zip",cat:ALL,colores:["Negro"],tallas:T,desc:"Suéter de punto con cuello alto y cierre corto, con el logotipo de Velloro pequeño al pecho. Espalda lisa."},
  {id:"hoodie-logotipo-velloro",foto:"hoodie-logo",nombre:"Hoodie con el logotipo Velloro",marca:"Velloro",tipo:"Hoodie",cat:ALL,colores:["Negro"],tallas:T,desc:"Hoodie oversize con bolsa canguro y el logotipo de Velloro pequeño al pecho. Espalda lisa."},
  {id:"sueter-logotipo-velloro",foto:"sueter-logo",nombre:"Suéter con el logotipo Velloro",marca:"Velloro",tipo:"Suéter",cat:ALL,colores:["Negro"],tallas:T,desc:"Suéter unisex de tela waffle con el logotipo de Velloro en grande al frente. Espalda lisa."},
];
const CATS = {inicio:"Inicio",todo:"Todas las prendas",hombre:"Hombre",mujer:"Mujer",accesorios:"Accesorios",favoritos:"Favoritos",velloro:"Velloro","velloro-division":"Velloro Division"};
