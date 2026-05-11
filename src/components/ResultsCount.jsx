// ResultsCount muestra cuántas bicicletas hay después de aplicar búsqueda y filtros.
// Es pequeño, pero mejora mucho la experiencia porque el usuario entiende
// inmediatamente si sus filtros están reduciendo el catálogo.
export default function ResultsCount({ count }) {
  return (
    <div className="mb-3 text-muted small fw-bold">
      {/*
        Aquí usamos un operador ternario para elegir singular o plural.

        Sintaxis:
        condición ? valorSiTrue : valorSiFalse

        Si count === 1, mostramos "bicicleta encontrada".
        En cualquier otro caso, mostramos "bicicletas encontradas".
      */}
      {count} {count === 1 ? 'bicicleta encontrada' : 'bicicletas encontradas'}
    </div>
  );
}
