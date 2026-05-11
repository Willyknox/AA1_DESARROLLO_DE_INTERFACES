// EmptyState se muestra cuando el catálogo no tiene resultados después de aplicar
// búsqueda, filtro u ordenación. Su función es explicar qué ha pasado y ofrecer
// una acción clara para recuperarse: limpiar los filtros.
export default function EmptyState({ onClearFilters }) {
  return (
    <div className="text-center py-5 bg-white rounded shadow-sm">
      <h4 className="text-muted">No se encontraron resultados</h4>
      <p>Prueba a cambiar los filtros o el texto de búsqueda.</p>

      {/*
        Cuando el usuario pulsa este botón, llamamos a onClearFilters.
        Esa función no se define aquí, sino en BikesPage, porque allí están los estados
        searchTerm, selectedBrand y sortOrder que hay que reiniciar.
      */}
      <button
        className="btn btn-outline-primary mt-2"
        onClick={onClearFilters}
      >
        Limpiar filtros
      </button>
    </div>
  );
}
