// FilterBar muestra los controles de filtrado y ordenación del catálogo.
// No guarda estado propio: recibe los valores actuales y las funciones para cambiarlos
// desde BikesPage. Esto lo convierte en un componente "controlado" por su padre.
export default function FilterBar({ brands, selectedBrand, onBrandChange, sortOrder, onSortChange }) {
  return (
    // d-flex organiza los controles en fila o columna según el tamaño de pantalla.
    // flex-column se usa en móvil y flex-md-row cambia a fila en pantallas medianas.
    <div className="d-flex flex-column flex-md-row gap-3 mb-4 p-3 bg-white rounded shadow-sm">
      <div className="flex-grow-1">
        {/*
          htmlFor conecta la etiqueta con el select mediante el id.
          Esto mejora la accesibilidad y permite que al pulsar el texto de la etiqueta
          se active el control correspondiente.
        */}
        <label htmlFor="brandFilter" className="form-label text-muted small fw-bold mb-1">Filtrar por marca</label>

        {/*
          Este select es controlado:
          - value={selectedBrand} indica qué opción está seleccionada actualmente.
          - onChange se ejecuta cuando el usuario cambia la selección.

          e.target.value contiene el valor elegido. Lo enviamos a onBrandChange,
          que en BikesPage realmente es setSelectedBrand.
        */}
        <select
          id="brandFilter"
          className="form-select"
          value={selectedBrand}
          onChange={(e) => onBrandChange(e.target.value)}
        >
          {/* value="" representa no filtrar por ninguna marca concreta. */}
          <option value="">Todas las marcas</option>

          {/*
            Convertimos el array de marcas en opciones del select.
            key={brand.id} ayuda a React a identificar cada option de forma estable.
          */}
          {brands.map(brand => (
            <option key={brand.id} value={brand.name}>{brand.name}</option>
          ))}
        </select>
      </div>

      <div className="flex-grow-1">
        <label className="form-label text-muted small fw-bold mb-1">Ordenar por precio</label>
        <div className="d-flex gap-2">
          {/*
            Este botón ordena de menor a mayor precio.
            La clase del botón cambia según sortOrder:
            - Si sortOrder === 'asc', se ve como botón activo (btn-primary).
            - Si no, se ve como botón secundario con borde.
          */}
          <button
            className={`btn flex-grow-1 ${sortOrder === 'asc' ? 'btn-primary' : 'btn-outline-secondary'}`}
            onClick={() => onSortChange('asc')}
          >
            Más baratas
          </button>

          {/* Igual que el anterior, pero para ordenar de mayor a menor precio. */}
          <button
            className={`btn flex-grow-1 ${sortOrder === 'desc' ? 'btn-primary' : 'btn-outline-secondary'}`}
            onClick={() => onSortChange('desc')}
          >
            Más caras
          </button>
        </div>
      </div>
    </div>
  );
}
