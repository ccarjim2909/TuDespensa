// Almacenamiento simulado (sin backend)
// Los alimentos se guardan en localStorage y la sesión en sessionStorage

const CLAVE_ALIMENTOS = "tudespensa_alimentos";
const CLAVE_SESION = "tudespensa_sesion";

// Alimentos iniciales (los mismos que ya teníamos en el HTML estático)
const ALIMENTOS_INICIALES = [
  {
    id: 1,
    nombre: "Huevos",
    categoria: "Huevos y Lácteos",
    cantidad: "6 unidades",
    caducidad: "2026-12-28",
    ubicacion: "Nevera",
    notas: "Huevos camperos talla L."
  },
  {
    id: 2,
    nombre: "Tomate Frito",
    categoria: "Condimentos y Salsas",
    cantidad: "1 bote (400g)",
    caducidad: "2027-03-15",
    ubicacion: "Despensa",
    notas: "Estilo casero en tarro de cristal."
  },
  {
    id: 3,
    nombre: "Orégano",
    categoria: "Condimentos y Salsas",
    cantidad: "1 frasco",
    caducidad: "2027-08-01",
    ubicacion: "Especiero",
    notas: "Orégano seco en hoja."
  },
  {
    id: 4,
    nombre: "Patatas",
    categoria: "Verduras y Hortalizas",
    cantidad: "1.5 kg",
    caducidad: "2026-12-05",
    ubicacion: "Despensa",
    notas: "Patata blanca para freír o cocer."
  },
  {
    id: 5,
    nombre: "Leche Entera",
    categoria: "Huevos y Lácteos",
    cantidad: "2 bricks (1L)",
    caducidad: "2026-12-20",
    ubicacion: "Despensa",
    notas: "Abrir y conservar en frío."
  },
  {
    id: 6,
    nombre: "Arroz Redondo",
    categoria: "Verduras y Hortalizas",
    cantidad: "1 paquete (1kg)",
    caducidad: "2027-06-10",
    ubicacion: "Despensa",
    notas: "Ideal para paellas y guisos."
  },
  {
    id: 7,
    nombre: "Cebolla Dulce",
    categoria: "Verduras y Hortalizas",
    cantidad: "3 unidades",
    caducidad: "2026-11-30",
    ubicacion: "Despensa",
    notas: "Conservar en lugar seco y fresco."
  },
  {
    id: 8,
    nombre: "Pechuga de Pollo",
    categoria: "Carnes y Pescados",
    cantidad: "500 g",
    caducidad: "2026-11-22",
    ubicacion: "Nevera",
    notas: "Fileteada, consumir pronto."
  },
  {
    id: 9,
    nombre: "Queso Rallado",
    categoria: "Huevos y Lácteos",
    cantidad: "1 bolsa (200g)",
    caducidad: "2026-12-12",
    ubicacion: "Nevera",
    notas: "Mezcla cuatro quesos."
  },
  {
    id: 10,
    nombre: "Aceite de Oliva Virgen Extra",
    categoria: "Condimentos y Salsas",
    cantidad: "750 ml",
    caducidad: "2027-09-01",
    ubicacion: "Despensa",
    notas: "Botella de cristal oscuro."
  },
  {
    id: 11,
    nombre: "Zanahorias",
    categoria: "Verduras y Hortalizas",
    cantidad: "3 unidades",
    caducidad: "2026-11-28",
    ubicacion: "Nevera",
    notas: "Zanahorias de huerto"
  },
  {
    id: 12,
    nombre: "Macarrones",
    categoria: "Verduras y Hortalizas",
    cantidad: "1 paquete (500g)",
    caducidad: "2027-05-15",
    ubicacion: "Despensa",
    notas: "Pasta de trigo duro."
  }
];

function inicializarAlimentos() {
  const guardados = localStorage.getItem(CLAVE_ALIMENTOS);
  if (!guardados) {
    localStorage.setItem(CLAVE_ALIMENTOS, JSON.stringify(ALIMENTOS_INICIALES));
  }
}

function obtenerAlimentos() {
  const datos = localStorage.getItem(CLAVE_ALIMENTOS);
  return datos ? JSON.parse(datos) : [];
}

function guardarAlimentos(alimentos) {
  localStorage.setItem(CLAVE_ALIMENTOS, JSON.stringify(alimentos));
}

function obtenerAlimentoPorId(id) {
  const alimentos = obtenerAlimentos();
  return alimentos.find(a => a.id === id);
}

function crearAlimento(dato) {
  const alimentos = obtenerAlimentos();
  const nuevoId = alimentos.length > 0 ? Math.max(...alimentos.map(a => a.id)) + 1 : 1;
  const nuevoAlimento = { id: nuevoId, ...dato };
  alimentos.push(nuevoAlimento);
  guardarAlimentos(alimentos);
  return nuevoAlimento;
}

function borrarAlimento(id) {
  let alimentos = obtenerAlimentos();
  alimentos = alimentos.filter(a => a.id !== id);
  guardarAlimentos(alimentos);
  return true;
}

function obtenerSesion() {
  const valor = sessionStorage.getItem(CLAVE_SESION);
  if (!valor) {
    return null;
  }
  try {
    return JSON.parse(valor);
  } catch {
    return null;
  }
}

function guardarSesion(usuario) {
  sessionStorage.setItem(CLAVE_SESION, JSON.stringify(usuario));
}

function limpiarSesion() {
  sessionStorage.removeItem(CLAVE_SESION);
}

export {
  obtenerAlimentos,
  obtenerAlimentoPorId,
  crearAlimento,
  borrarAlimento,
  obtenerSesion,
  guardarSesion,
  limpiarSesion,
  inicializarAlimentos
};
