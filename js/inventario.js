import {
  obtenerAlimentos,
  crearAlimento,
  inicializarAlimentos
} from "./almacen.js";
import {
  renderizarListadoAlimentos,
  renderizarDetalleAlimento,
  mostrarEstadoListado
} from "./ui.js";

// Inicializar datos por defecto si no existen
inicializarAlimentos();

const listaStock = document.querySelector("#lista-alimentos");
const contadorStock = document.querySelector(".inventario-stock__contador");
const panelDetalle = document.querySelector("#detalle-alimento");

if (!listaStock || !panelDetalle) {
  // No estamos en la página de inventario, salir
  throw new Error("Elementos de inventario no encontrados");
}

const inputBuscador = document.getElementById("buscador-alimentos");
const selectCategoria = document.getElementById("filtro-categoria");
const selectOrden = document.getElementById("orden-alimentos");

let temporizadorDebounce = null;

// Cargar categorías únicas en el filtro y en el formulario
function cargarCategorias() {
  const alimentos = obtenerAlimentos();
  const categorias = [...new Set(alimentos.map(a => a.categoria))].sort();

  if (selectCategoria) {
    selectCategoria.innerHTML = "<option value=\"\">Todas las categorías</option>";
    categorias.forEach((categoria) => {
      const option = document.createElement("option");
      option.value = categoria;
      option.textContent = categoria;
      selectCategoria.appendChild(option);
    });
  }

  const selectFormulario = document.getElementById("alimento-categoria");
  if (selectFormulario) {
    selectFormulario.innerHTML = "<option value=\"\">Selecciona una categoría</option>";
    categorias.forEach((categoria) => {
      const option = document.createElement("option");
      option.value = categoria;
      option.textContent = categoria;
      selectFormulario.appendChild(option);
    });
  }

  return categorias;
}

function obtenerParametros() {
  const parametros = {
    q: "",
    categoria: "",
    orden: ""
  };

  if (inputBuscador && inputBuscador.value.trim() !== "") {
    parametros.q = inputBuscador.value.trim().toLowerCase();
  }

  if (selectCategoria && selectCategoria.value !== "") {
    parametros.categoria = selectCategoria.value;
  }

  if (selectOrden && selectOrden.value !== "") {
    parametros.orden = selectOrden.value;
  }

  return parametros;
}

function filtrarYOrdenar(alimentos, parametros) {
  let resultado = [...alimentos];

  // Filtrar por búsqueda
  if (parametros.q) {
    resultado = resultado.filter(a => a.nombre.toLowerCase().includes(parametros.q));
  }

  // Filtrar por categoría
  if (parametros.categoria) {
    resultado = resultado.filter(a => a.categoria === parametros.categoria);
  }

  // Ordenar
  if (parametros.orden === "nombre-asc") {
    resultado.sort((a, b) => a.nombre.localeCompare(b.nombre));
  } else if (parametros.orden === "nombre-desc") {
    resultado.sort((a, b) => b.nombre.localeCompare(a.nombre));
  } else if (parametros.orden === "caducidad-asc") {
    resultado.sort((a, b) => new Date(a.caducidad) - new Date(b.caducidad));
  } else if (parametros.orden === "caducidad-desc") {
    resultado.sort((a, b) => new Date(b.caducidad) - new Date(a.caducidad));
  }

  return resultado;
}

function actualizarContador(cantidad) {
  if (contadorStock) {
    contadorStock.textContent = cantidad + " alimentos";
  }
}

async function cargarAlimentos() {
  try {
    mostrarEstadoListado(listaStock, "cargando", "Cargando alimentos...");
    const alimentos = obtenerAlimentos();
    const parametros = obtenerParametros();
    const filtrados = filtrarYOrdenar(alimentos, parametros);

    actualizarContador(filtrados.length);
    renderizarListadoAlimentos(listaStock, filtrados, panelDetalle);
  } catch (error) {
    mostrarEstadoListado(listaStock, "error", "No se pudieron cargar los alimentos.");
  }
}

// Eventos de filtros
if (inputBuscador) {
  inputBuscador.addEventListener("input", () => {
    clearTimeout(temporizadorDebounce);
    temporizadorDebounce = setTimeout(() => {
      cargarAlimentos();
    }, 250);
  });
}

if (selectCategoria) {
  selectCategoria.addEventListener("change", () => {
    cargarAlimentos();
  });
}

if (selectOrden) {
  selectOrden.addEventListener("change", () => {
    cargarAlimentos();
  });
}

// Formulario de añadir alimento (siempre habilitado, sin necesidad de sesión)
const form = document.querySelector(".formulario-ingrediente");
if (form) {
  const inputNombre = document.getElementById("alimento-nombre");
  const selectCat = document.getElementById("alimento-categoria");
  const inputCantidad = document.getElementById("alimento-cantidad");
  const inputCaducidad = document.getElementById("alimento-caducidad");
  const selectUbicacion = document.getElementById("alimento-ubicacion");

  form.addEventListener("submit", (evento) => {
    evento.preventDefault();

    const nuevoAlimento = {
      nombre: inputNombre.value.trim(),
      categoria: selectCat.value,
      cantidad: inputCantidad.value.trim(),
      caducidad: inputCaducidad.value,
      ubicacion: selectUbicacion.value
    };

    try {
      crearAlimento(nuevoAlimento);
      form.reset();
      cargarAlimentos();
    } catch (error) {
      alert("No se pudo añadir el alimento.");
    }
  });
}

// Inicializar
cargarCategorias();
cargarAlimentos();
