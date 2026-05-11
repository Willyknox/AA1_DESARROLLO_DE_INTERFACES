import { Link } from 'react-router-dom';

// Header representa la barra de navegación superior.
// Es un componente común porque aparece en todas las páginas desde App.jsx.
export default function Header() {
  return (
    // Clases Bootstrap:
    // - navbar: activa estilos de barra de navegación.
    // - navbar-expand-lg: en pantallas grandes se muestra expandida; en pequeñas se colapsa.
    // - navbar-dark bg-dark: colores oscuros para la barra.
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">
        {/*
          Link sustituye a <a> para navegación interna en React Router.
          Evita recargar la página completa y mantiene la experiencia de SPA
          (Single Page Application).
        */}
        <Link className="navbar-brand fw-bold" to="/">BikeShop</Link>

        {/*
          Botón hamburguesa de Bootstrap para móviles.
          data-bs-target="#navbarNav" indica qué bloque se abre/cierra.
          En este proyecto se usan atributos de Bootstrap; para que el colapso funcione
          en navegador, Bootstrap JS debe estar disponible en la app.
        */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Este div es el contenido que se colapsa/expande en pantallas pequeñas. */}
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <Link className="nav-link" to="/">Inicio</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/bikes">Catálogo</Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
