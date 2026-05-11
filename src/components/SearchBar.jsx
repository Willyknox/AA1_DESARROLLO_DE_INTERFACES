// SearchBar muestra el campo de búsqueda del catálogo.
// Recibe el texto actual y la función para actualizarlo desde BikesPage.
export default function SearchBar({ searchTerm, onSearchChange }) {
  return (
    <div className="mb-4">
      {/* input-group es una clase de Bootstrap para unir visualmente el icono y el input. */}
      <div className="input-group input-group-lg shadow-sm">
        <span className="input-group-text bg-white border-end-0">
          {/*
            Este SVG es el icono de lupa. No tiene lógica de React; simplemente es dibujo
            vectorial incluido directamente en el JSX.
          */}
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-search text-muted" viewBox="0 0 16 16">
            <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001q.044.06.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1 1 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0"/>
          </svg>
        </span>

        {/*
          Input controlado:
          - value={searchTerm} hace que el valor visible venga del estado de BikesPage.
          - onChange captura lo que escribe el usuario.

          Cada vez que se escribe una letra, e.target.value contiene el texto completo
          del input. Llamamos a onSearchChange con ese texto para actualizar el estado.
        */}
        <input
          type="text"
          className="form-control border-start-0 ps-0"
          placeholder="Buscar por modelo o marca..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>
    </div>
  );
}
