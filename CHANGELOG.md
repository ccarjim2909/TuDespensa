# Registro de uso de Inteligencia Artificial (CHANGELOG)

## Órbita 1 — Diseño UX/UI

### Investigación y Definición
* **Qué se pidió:** Que a partir de un formulario que envié a la gente, me sacara la persona más adecuada para la app y la contraria, para tener la persona principal y la secundaria.
* **Qué devolvió la IA:** Resumen de User Personas y estructura de los dos User Persona.
* **Qué se conservó:** Los perfiles de María y Manuela.
* **Qué se cambió y por qué:** Se ajustaron y detallaron las frustraciones, motivaciones y comportamientos de ambos perfiles tras analizar las respuestas del cuestionario.

### Prototipado y Wireframes (Figma)
* **Qué se pidió:** Generación de un Wireframe para desktop teniendo en cuenta el que ya tenía hecho de móvil, con logo en insignia circular.
* **Qué devolvió la IA:** Códigos SVG con layout neutro en escala de grises, 12 columnas (escritorio) y sistema espacial basado en múltiplos de 8px.
* **Qué se conservó:** Toda la disposición de componentes en escala de grises y el logo minimalista del monigote de palo en estilo *stickman*.
* **Qué se cambió y por qué:** Se ajustaron los textos a los nombres definitivos del inventario (`Mi Inventario`, `Escanear Alimento`, `Recetas Sugeridas`, etc.) para que encajaran con el Sitemap y el User Flow.

### Documentación y Memoria de Proyecto (GitHub & Brief)
* **Qué se pidió:** Redacción y estructuración del archivo `BRIEF.md` (problema, alcance del MVP, resumen de perfiles, criterios de éxito y restricciones de sostenibilidad) a partir de la documentación oficial de la asignatura y el enunciado del proyecto.
* **Qué devolvió la IA:** Una propuesta completa de `BRIEF.md` basada en las especificaciones de los módulos de la Órbita 1, junto con un borrador de estructura para el `CHANGELOG.md`.
* **Qué se conservó:** La justificación del problema basada en la fatiga mental y el desperdicio alimentario, los criterios de éxito cuantitativos y el presupuesto de peso de página (500 KB) alineado con la directiva 2.4 de las *Web Sustainability Guidelines*.
* **Qué se cambió y por qué:** Se ajustaron las referencias de las User Personas (María y Manuela) y los enlaces directos a FigJam/Figma para adaptar el contenido a la estructura real del repositorio en GitHub.

---

## Órbita 2 — Sistema Visual y Design System

### Documentación y Memoria del Sistema Visual (`ORBITA2.md`)
* **Qué se pidió:** Redacción, revisión y estructuración del entregable escrito `ORBITA2.md` a partir de las decisiones tomadas en Figma (retícula de 4 y 12 columnas, escala tipográfica IBM Plex, tokens de color y la lista de comprobación de la rúbrica).
* **Qué devolvió la IA:** Un borrador estructurado en Markdown con las tablas de enlace al archivo de Figma/Prototipos, la lista de verificación de requisitos superados y los resúmenes explicativos por subsistema (color, tipografía, espaciado, componentes y responsive).
* **Qué se conservó:** La justificación técnica del uso de Auto Layout, la escala espacial basada en 8px/4px, el desglose de componentes reales (tarjetas, escáner, cabecera) y los enlaces directos a las páginas del lienzo de Figma.
* **Qué se cambió y por qué:** Se ajustó la terminología de las variables a su nombre en español (`color/primario`), se formatearon adecuadamente los enlaces del prototipo en las tablas y se matizó la decisión de adaptar Desktop vs Mobile.

---

## Órbita 3 — Maquetación y Sistema en Código

### Diseño adaptable y Container Query
* **Qué se pidió:** Justificar el breakpoint `48rem` (768px) en relación con las User Personas y explicar el uso de `@container`.
* **Qué devolvió la IA:** Una justificación del breakpoint basada en móviles y tablets, y el uso de `@container` en `.tarjeta-receta`.
* **Qué se conservó:** El breakpoint `48rem` y la container query en `.lista-recetas__item` / `.tarjeta-receta`.
* **Qué se cambió y por qué:** Se explicó que el breakpoint da cabida a María (móvil) y Manuela (móvil/tablet), y que `.tarjeta-receta` apila en columna por defecto y pasa a fila con `@container (min-width: 48rem)`.

### Muestrario (`componentes.html`, `scss/components/_componentes.scss`)
* **Qué se pidió:** Crear `componentes.html` como entregable obligatorio, cubriendo botones, formularios, pestañas, tarjetas, navegación y avisos.
* **Qué devolvió la IA:** Un esqueleto HTML con los componentes y clases BEM.
* **Qué se conservó:** El uso exclusivo de clases BEM y objetos existentes (`.o-contenedor`, `.cabecera`, `.nav-inferior`, etc.), sin `<div>` innecesarios.
* **Qué se cambió y por qué:** Se limpió el HTML eliminando duplicidades, se integraron los componentes con sus tamaños reales (tarjetas envueltas en sus cuadrículas `.o-cuadricula`, `.o-cuadricula-secciones`, `.lista-recetas`), y se añadió la sección de ficha de detalle (`.ficha-detalle`).

### Documentación de la Órbita 3 (`ORBITA3.md`)
* **Qué se pidió:** Documentar las decisiones técnicas de la órbita, explicando la arquitectura ITCSS, los tokens CSS, los componentes, el diseño adaptable y el modo oscuro.
* **Qué devolvió la IA:** Un borrador de `ORBITA3.md` con los apartados de enlaces, decisiones y uso de IA.
* **Qué se conservó:** La estructura de la tabla de enlaces y los apartados de Sass, diseño adaptable y modo oscuro.
* **Qué se cambió y por qué:** Se redactaron de forma más directa los apartados de componentes, modo oscuro y diferencias respecto a Figma, añadiendo detalles sobre los componentes reales creados (`ficha-detalle`, `pestanas`, `filtros-alimentos`, `tarjeta-ayuda`), el uso de `light-dark()` para el modo oscuro y los cambios en `index.html` (banner con imagen de fondo, tarjeta destacada con logo más grande).

---