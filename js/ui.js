// Mapeo de nombres de archivo de imagen (por acentos y espacios)
const IMAGENES_ALIMENTOS = {
  huevos: "img/huevos.jpg",
  "tomate frito": "img/tomate-frito.jpg",
  orégano: "img/oregano.jpg",
  patatas: "img/patatas.jpg",
  "leche entera": "img/leche.jpg",
  "arroz redondo": "img/arroz.jpg",
  "cebolla dulce": "img/cebolla.jpg",
  "pechuga de pollo": "img/pechuga-pollo.jpg",
  "queso rallado": "img/queso-rallado.jpg",
  "aceite de oliva virgen extra": "img/aceite.jpg",
  zanahorias: "img/zanahorias.jpg",
  macarrones: "img/macarrones.jpg"
};

function obtenerImagenAlimento(nombre) {
  const clave = nombre.toLowerCase().trim();
  return IMAGENES_ALIMENTOS[clave] || null;
}

export function renderizarListadoAlimentos(contenedor, alimentos, panelDetalle) {
  contenedor.innerHTML = "";

  if (alimentos.length === 0) {
    const li = document.createElement("li");
    li.className = "o-cuadricula__item";
    li.innerHTML = "<p style='grid-column: 1 / -1; text-align: center; opacity: 0.72;'>No hay alimentos que coincidan con los filtros.</p>";
    contenedor.appendChild(li);
    return;
  }

  alimentos.forEach((alimento) => {
    const li = document.createElement("li");
    li.className = "o-cuadricula__item";

    const rutaImagen = obtenerImagenAlimento(alimento.nombre);
    const htmlImagen = rutaImagen
      ? `<figure class="tarjeta-alimento__imagen"><img src="${rutaImagen}" alt="${alimento.nombre}"></figure>`
      : "";

    li.innerHTML = `
      <article class="tarjeta-alimento" data-id="${alimento.id}">
        ${htmlImagen}
        <h3 class="tarjeta-alimento__nombre">${alimento.nombre}</h3>
        <p class="tarjeta-alimento__categoria">${alimento.categoria}</p>
        <button type="button" class="tarjeta-alimento__detalle boton boton--secundario boton--mediano">Ver ficha</button>
      </article>
    `;

    const articulo = li.querySelector(".tarjeta-alimento");
    articulo.addEventListener("click", (evento) => {
      renderizarDetalleAlimento(panelDetalle, alimento);
      panelDetalle.hidden = false;
      panelDetalle.scrollIntoView({ behavior: "smooth" });
    });

    contenedor.appendChild(li);
  });
}

export function renderizarDetalleAlimento(contenedorDetalle, alimento) {
  contenedorDetalle.innerHTML = `
    <article class="ficha-detalle">
      <header class="ficha-detalle__cabecera">
        <h2 class="ficha-detalle__titulo">${alimento.nombre}</h2>
        <span class="ficha-detalle__etiqueta">${alimento.categoria}</span>
      </header>
      <div class="ficha-detalle__contenido">
        <dl class="ficha-detalle__datos">
          <dt>Cantidad disponible:</dt>
          <dd>${alimento.cantidad}</dd>
          <dt>Ubicación:</dt>
          <dd>${alimento.ubicacion}</dd>
          <dt>Fecha de caducidad:</dt>
          <dd>${alimento.caducidad}</dd>
          <dt>Notas:</dt>
          <dd>${alimento.notas}</dd>
        </dl>
        <figure class="ficha-detalle__imagen">
          <img src="${obtenerImagenAlimento(alimento.nombre)}" alt="${alimento.nombre}" onerror="this.src='img/refrigerator.svg'">
        </figure>
      </div>
    </article>
  `;
  contenedorDetalle.hidden = false;
}

export function mostrarEstadoListado(contenedor, tipo, mensaje) {
  contenedor.innerHTML = "";
  const li = document.createElement("li");
  li.className = "o-cuadricula__item";
  li.innerHTML = "<p class=\"listado__estado listado__estado--" + tipo + "\">" + mensaje + "</p>";
  contenedor.appendChild(li);
}
