# Documentación AA1 - Diseño de Interfaces

## 1. Datos del Proyecto
* **Nombre de la Aplicación:** BikeShop Frontend
* **Autor:** Guillermo Labara
* **Asignatura:** Desarrollo de Interfaces (2º DAM)

---

## 2. Propósito
BikeShop Frontend es un catálogo interactivo de bicicletas desarrollado como Single Page Application (SPA). El propósito principal es permitir a los usuarios explorar, buscar, filtrar y visualizar en detalle bicicletas de diferentes tipos y marcas, ofreciendo una experiencia de usuario fluida, sin recargas de página y con retroalimentación constante.

---

## 3. Funcionalidades Implementadas (Cumplimiento de Requisitos)

### Obligatorias (5 puntos)
1. **Consumo de 3 Endpoints (API REST):**
   * Se ha configurado una API real utilizando `json-server` que expone los endpoints `/bikes`, `/bikes/:id` y `/brands`.
   * En cada llamada (centralizada en `src/services/bikeService.js`) se gestiona correctamente el estado de *Loading* y el estado de *Error*.
2. **Navegación Dinámica:**
   * Uso de `react-router-dom` con un `<Header>` consistente en todas las vistas.
   * Rutas implementadas: `/` (Inicio), `/bikes` (Catálogo) y la ruta dinámica `/bikes/:id` (Detalle de una bicicleta).
3. **Búsqueda Dinámica, Filtrado y Ordenación:**
   * Todo integrado de forma reactiva (sin botón de "Buscar" / submit).
   * El listado se filtra instantáneamente al escribir en el buscador o seleccionar una marca.
   * Se incluye botón para ordenar los resultados por precio ascendente o descendente.
4. **Componentes Funcionales y Estructura:**
   * La aplicación cuenta con 9 componentes funcionales organizados lógicamente (ej: `Header.jsx`, `BikeCard.jsx`, `FilterBar.jsx`, etc.) separados de las `pages`.
5. **Principios de Diseño (Gestalt y DCU):**
   * Se aplican principios visuales, con estructura consistente. Se utiliza Bootstrap 5.3 para asegurar diseño responsive y accesible (contraste, tamaños adecuados).

### Extras Implementados (2 puntos)
1. **Metodología Gitflow:**
   * Se ha usado control de versiones Git desde el inicio, con rama principal y rama `develop`, realizando commits atómicos de la evolución del proyecto.
2. **Retroalimentación clara:**
   * La aplicación siempre informa al usuario. Si no hay resultados de búsqueda, muestra un mensaje amigable en pantalla con opción de limpiar filtros. También muestra la cuenta exacta de bicicletas encontradas.

---

## 4. Stack Tecnológico
* **Frontend:** React 19, Vite, React Router DOM 7.
* **Estilos:** Bootstrap 5.3 (vía CDN), CSS Variables, Google Fonts (Inter).
* **Backend simulado:** `json-server` (como dependencia de desarrollo).

---

## 5. Justificaciones de Diseño (Leyes de Gestalt)

Se han aplicado intencionadamente las siguientes leyes visuales en la construcción de la interfaz.

### Ley de Proximidad
> *Los elementos visuales que están más cercanos se perciben como un grupo o unidad.*

**Aplicación:** En el componente de la tarjeta de bicicleta (`BikeCard.jsx`), la información textual de la bicicleta (modelo, marca, precio) se agrupa junta en un bloque central, con márgenes estrechos entre ellos, pero separada deliberadamente de la imagen superior y del botón "Ver detalle" inferior. Esto ayuda al ojo del usuario a identificar rápidamente la "metadata" como un solo bloque funcional, entendiendo al momento que el botón de abajo es la acción a realizar sobre esa metadata.

*[NOTA PARA GUILLERMO: Añade aquí una captura de pantalla de una tarjeta de bicicleta recortada]*

### Ley de Similitud
> *Los elementos que comparten características visuales (forma, tamaño, color, textura) se perciben como pertenecientes al mismo grupo.*

**Aplicación:** En la vista del catálogo (`BikesPage.jsx`), todas las tarjetas se renderizan utilizando exactamente la misma estructura base (mismo tamaño de imagen, misma tipografía, misma alineación y posición del botón). Esto indica al usuario de manera inconsciente que todos los elementos mostrados pertenecen a la misma categoría (son bicicletas). 
Además, se ha usado la similitud inversa para las "etiquetas" (badges): todas tienen la misma forma y tamaño, pero cambian de color según el tipo de bicicleta (ej. azul para ciudad, verde para montaña), permitiendo una clasificación visual rápida dentro del mismo grupo uniforme.

*[NOTA PARA GUILLERMO: Añade aquí una captura de pantalla del listado general (catálogo) mostrando varias tarjetas a la vez]*
