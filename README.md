# VELLORO · Tienda en línea

Tienda de VELLORO y Velloro Division. Los clientes eligen prenda, color y talla,
arman su carrito y mandan el pedido por **WhatsApp** con un mensaje ya escrito.
No hay pagos en la página: el pago y la entrega se acuerdan por WhatsApp.

Es una página estática (solo HTML, CSS y JavaScript), así que no necesita
servidor ni base de datos y se puede publicar gratis con GitHub Pages.

## Archivos

```
index.html          Estructura de la página (cabecera, menú, carrito, pie)
css/styles.css      Todo el diseño
js/productos.js     DATOS: WhatsApp, precios, lanzamientos y prendas  ← lo que vas a editar
js/app.js           Lógica de la tienda (no hace falta tocarla)
img/                Logo, portada y fotos de las prendas
```

## Cambios más comunes (todo en `js/productos.js`)

| Quiero…                         | Edita…                                                                 |
|---------------------------------|------------------------------------------------------------------------|
| Cambiar el número de WhatsApp   | `whatsapp` (con `521` + 10 dígitos) y `whatsappTexto`                   |
| Cambiar precios normales        | `PRECIOS` (por tipo de prenda y, si cambia, por color)                 |
| Cambiar fecha o precio de lanzamiento | `LANZAMIENTOS` (`fecha`, `hasta` y `precios`)                    |
| Quitar la preventa              | `antesDelLanzamiento`: `"visible"` o `"oculto"`                         |
| Agregar una prenda              | Sube sus fotos a `img/` y copia una línea de `PRODUCTOS`               |

**Fotos:** cada color lleva dos fotos, frente y espalda:
`img/<foto>-<color>-1.jpg` y `img/<foto>-<color>-2.jpg`
(por ejemplo `img/playera-ds-gris-1.jpg`). El color va en minúsculas y sin acentos.

**Número de WhatsApp:** para celulares de México usa `521` + los 10 dígitos
(`5213338467811`). Con solo `52`, a veces WhatsApp dice que el número no está registrado.

## Probarla en tu computadora

Abre `index.html` con doble clic en tu navegador. Así funciona todo.

## Publicarla con GitHub Pages

1. Crea una cuenta en github.com (si no tienes).
2. Crea un repositorio nuevo con el botón **New** (por ejemplo `velloro`). Déjalo como **Public**.
3. En el repositorio, entra a **Add file → Upload files** y arrastra **todo el contenido**
   de esta carpeta (`index.html`, `css`, `js`, `img`, `README.md`). Luego dale **Commit changes**.
4. Ve a **Settings → Pages**. En *Branch* elige `main` y la carpeta `/ (root)`, y guarda.
5. Espera uno o dos minutos. La página quedará en
   `https://<tu-usuario>.github.io/velloro/`.

Para cambiar algo después, edita el archivo directo en GitHub (ícono del lápiz)
o vuelve a subirlo. La página se actualiza sola en uno o dos minutos.

**Dominio propio (opcional):** si compran algo como `velloro.mx`, se conecta en
**Settings → Pages → Custom domain**.
