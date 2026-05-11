// LoadingSpinner muestra una animación mientras esperamos datos.
// La prop message tiene un valor por defecto: si no se pasa ningún mensaje,
// se mostrará "Cargando...".
export default function LoadingSpinner({ message = 'Cargando...' }) {
  return (
    <div className="container py-5 text-center">
      {/*
        spinner-border es el spinner de Bootstrap.
        role="status" ayuda a indicar que este elemento representa un estado de carga.
      */}
      <div className="spinner-border text-primary" role="status">
        {/*
          visually-hidden oculta el texto visualmente, pero lo deja disponible para
          lectores de pantalla. Es una mejora de accesibilidad.
        */}
        <span className="visually-hidden">{message}</span>
      </div>

      {/* También mostramos el mensaje de carga de forma visible para el usuario. */}
      <p className="mt-3 text-muted">{message}</p>
    </div>
  );
}
