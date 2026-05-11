// Footer es el pie de página común de la aplicación.
// Al estar incluido en App.jsx fuera de las rutas, aparece en todas las páginas.
export default function Footer() {
  return (
    <footer className="footer text-center mt-5">
      <div className="container">
        <p className="mb-0">© 2026 BikeShop Frontend - Proyecto AA1 Diseño de Interfaces</p>

        {/*
          small se usa para texto secundario. text-muted reduce el peso visual
          para que no compita con el contenido principal.
        */}
        <small className="text-muted">Desarrollado para la evaluación de diseño centrado en usuario y React.</small>
      </div>
    </footer>
  );
}
