import { Link } from 'react-router-dom';

// ErrorMessage centraliza la forma de mostrar errores.
// Así evitamos repetir el mismo bloque de alerta en varias páginas.
//
// Props:
// - message: texto principal del error.
// - showBackButton: indica si además queremos mostrar un botón para volver al catálogo.
//   Tiene valor por defecto false, así que si no se pasa la prop, no muestra el botón.
export default function ErrorMessage({ message, showBackButton = false }) {
  return (
    <div className="container py-5 text-center">
      {/*
        alert alert-danger son clases de Bootstrap para mostrar una caja de error.
        role="alert" ayuda a tecnologías de asistencia a interpretar este bloque
        como un mensaje importante.
      */}
      <div className="alert alert-danger" role="alert">
        <h4 className="alert-heading">Error</h4>
        <p>{message}</p>

        {/*
          Si showBackButton es false, asumimos que el error probablemente viene
          de no tener json-server en marcha, así que damos una pista concreta.

          El operador ! significa "no". Por tanto, !showBackButton es true cuando
          showBackButton vale false.
        */}
        {!showBackButton && (
          <>
            {/*
              <>...</> es un Fragment de React. Sirve para agrupar varios elementos
              sin crear un div extra en el HTML final.
            */}
            <hr />
            <p className="mb-0">Asegúrate de tener el json-server en ejecución.</p>
          </>
        )}
      </div>

      {/*
        Si showBackButton es true, mostramos un enlace para volver al catálogo.
        Esto se usa especialmente en la página de detalle, por ejemplo si una bici
        concreta no existe.
      */}
      {showBackButton && (
        <Link to="/bikes" className="btn btn-outline-primary mt-3">Volver al catálogo</Link>
      )}
    </div>
  );
}
