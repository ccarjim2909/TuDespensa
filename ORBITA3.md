# Órbita 3: maquetación de TuDespensa

## Enlaces

| Qué | Enlace |
|---|---|
| Aplicación publicada | [TuDespensa](https://ccarjim2909.github.io/TuDespensa/) |
| Página de componentes | [componentes.html](https://ccarjim2909.github.io/TuDespensa/componentes.html) |
| Archivo de Figma | [Figma Design](https://www.figma.com/design/195GvADRkNIFLydCVnL7qa/Proyecto-TuDespensa) |

## Decisiones

### Sass

He usado la arquitectura ITCSS con las capas `settings`, `generic`, `elements`, `objects` y `components`, cada una en su carpeta y ordenada en `scss/main.scss`. Para la cascada he usado `@layer settings, generic, elements, objects, components;` junto con los `@use` agrupados por capa. Los breakpoints los defino en `scss/tools/_mixins.scss` en `rem` (`$bp-md: 48rem`, etc.) y el mixin `@mixin from($bp)` genera la media query. El mixin `@mixin escritorio` lo dejo como alias de `@include from($bp-md)` para no romper los parciales que ya tenía.

### Del sistema al código

Los tokens de Figma los pasé a CSS custom properties en `scss/settings/` (`_colores.scss`, `_tipografia.scss`, `_tamanos.scss`). Cambié la media query `@media (prefers-color-scheme: dark)` por la función moderna `light-dark(valor-claro, valor-oscuro)` para cada color, y puse `color-scheme: light dark;` en `:root`. Los interlineados los puse como números sin unidad (`1`, `1.5`, `1.75`, `2`) y `--tamano-destacado` usa `clamp(1.5rem, 1.25rem + 1.5vw, 2rem)` para que sea fluido entre móvil y escritorio. Añadí los tokens que me faltaban: `--radio-pestana`, `--color-sombra-foco`, `--color-sombra-error` y `--color-tarjeta` (para superficies elevadas como tarjetas y fichas).

### Componentes

Los componentes que tengo en `scss/components/` son:

* `.boton` — variantes `--primario` y `--secundario`; tamaños `--pequeno`, `--mediano`, `--grande`; estados `:hover`, `:focus-visible`, `:disabled` y modificador `.boton--deshabilitado`.
* `.campo` — estados normal, con valor, `:disabled` y error (`.campo--error` + `.campo__error`).
* `.formulario-auth` y `.formulario-ingrediente` — formularios de acceso/registro y de añadir ingrediente.
* `.pestanas` — con `.pestanas__enlace` y modificador `.pestanas__enlace--activo`.
* `.tarjeta-destacada`, `.tarjeta-seccion`, `.tarjeta-alimento`, `.tarjeta-receta`, `.tarjeta-auth` — cada una con sus elementos BEM (`__contenido`, `__titulo`, `__ilustracion`, etc.).
* `.cabecera` — con `.cabecera__marca`, `.cabecera__nav`, `.cabecera__accion` y modificador `.cabecera--simple`.
* `.nav-inferior` — con `.nav-inferior__lista`, `.nav-inferior__item`, `.nav-inferior__enlace` y `.nav-inferior__enlace--activo`.
* `.aviso-stock` — con `.aviso-stock__icono` y `.aviso-stock__texto`.
* `.ficha-detalle` — ficha de detalle de alimento con sus elementos (`.ficha-detalle__cabecera`, `.ficha-detalle__titulo`, `.ficha-detalle__etiqueta`, `.ficha-detalle__datos`), mostrada en `.inventario-detalle`.
* `.tarjeta-ayuda` — tarjeta de guía de conservación (`.tarjeta-ayuda__cabecera`, `.tarjeta-ayuda__titulo`, `.tarjeta-ayuda__etiqueta`, `.tarjeta-ayuda__contenido`, `.tarjeta-ayuda__categoria`, `.tarjeta-ayuda__categoria-bloque`, `.tarjeta-ayuda__estado`).
* `.filtros-alimentos` — filtros de búsqueda, categoría y ordenación (`.filtros-alimentos__grupo`, `.filtros-alimentos__etiqueta`).
* `.inventario-detalle` — contenedor de la ficha de detalle.
* `.lista-recetas`, `.o-cuadricula`, `.o-cuadricula-secciones`, `.o-contenedor` — objetos y listas de página.

### Diseño adaptable

El breakpoint principal es `$bp-md: 48rem` (768px). Lo elegí porque coincide con el ancho de transición entre móvil y escritorio de los wireframes de Figma y cubre los dispositivos de ambas User Personas (María, que usa principalmente móvil; Manuela, que usa móvil y tablet). Por debajo de 48rem la página se ve en columna única con navegación inferior fija; a partir de 48rem se activan los diseños de escritorio (cabecera más alta, menú desplegado, cuadrículas de más columnas).

La Container Query la uso en `.tarjeta-receta`: su padre `.lista-recetas__item` declara `container-type: inline-size;` y `.tarjeta-receta` apila su contenido en columna por defecto, pasando a `flex-direction: row` con `@container (min-width: 48rem)` cuando el contenedor tiene suficiente ancho.

### Modo oscuro

Definí `color-scheme: light dark;` en `:root` y cada token de color usa `light-dark(valor-claro, valor-oscuro)`, conservando los mismos códigos hexadecimales del modo claro y definiendo los oscuros. Se añadieron los tokens de sombra `--color-sombra-foco` y `--color-sombra-error` con valores distintos por modo, para mantener el contraste de los focos y los estados de error en ambos esquemas. Los fondos, bordes y superficies se invierten adecuadamente para que se vea bien en modo oscuro sin necesidad de media query `prefers-color-scheme`.

### Diferencias justificadas respecto a Figma

En esta órbita añadí cosas que no estaban en los wireframes iniciales de Figma:

* **Ficha de detalle de alimento (`.ficha-detalle`)**: se abre al hacer clic sobre una tarjeta de alimento en `inventario.html` y muestra cantidad, ubicación, caducidad y notas.
* **Guía de conservación en cuadrícula** (`index.html`): los 5 consejos de conservación en tarjetas dentro de `.tarjeta-ayuda__contenido`, con 2 columnas en escritorio y 1 en móvil.
* **Banner destacado con imagen de fondo** (`index.html`, `.tarjeta-destacada`): puse una imagen real (`img/encimera.jpeg`) con `background-size: cover` y un overlay oscuro para que se vea el texto encima. El título y la descripción van en blanco con sombra para que se lean bien en modo claro y oscuro.
* **Logotipo más grande en la tarjeta destacada**: el icono circular pasó de `72px` a `112px` en escritorio.
* **Imágenes reales**: puse fotos JPG de los alimentos (`huevos.jpg`, `tomate-frito.jpg`, `oregano.jpg`, `patatas.jpg`, `tortilla.jpg`, `huevos-papas.jpg`) y los iconos SVG de sección (`refrigerator.svg`, `chef-hat.svg`, `icono-stock.svg`, `icono-recetas.svg`, `icono-recetas-seccion.svg`, `icono-inventario.svg`).
* **Formulario de ingrediente sin sesión** (`inventario.html`): está siempre habilitado y los alimentos se guardan en `localStorage` con JavaScript.
* **Filtros de alimentos** (`inventario.html`): buscador por nombre, filtro por categoría y ordenador por nombre/caducidad, con renderizado dinámico mediante JavaScript.
* **JavaScript**: `js/almacen.js` (almacenamiento en `localStorage` y `sessionStorage`), `js/ui.js` (renderizado de tarjetas y fichas), `js/inventario.js` (filtros, formulario, apertura de ficha al hacer clic), `js/inicio.js` (carga de `ayuda.txt` con `fetch`).

### Uso de IA y pendientes

La IA me ayudó a  estructurar la documentación y a proponer el esqueleto del `componentes.html`. Todo el código CSS/SCSS final, la arquitectura ITCSS, los tokens, los mixins, las container queries y los ajustes de modo oscuro los revisé y escribí yo manualmente.

Pendientes: conectar los formularios con un backend real, añadir pruebas automatizadas, completar el contenido de las páginas que faltan para la Órbita 4.