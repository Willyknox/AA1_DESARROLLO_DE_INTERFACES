import { Link } from 'react-router-dom';

// HomePage es la página de inicio.
// No tiene lógica de estado ni llamadas a API: su función principal es presentar
// el proyecto y guiar al usuario hacia el catálogo.
export default function HomePage() {
  return (
    <div>
      {/*
        Sección hero: suele ser el bloque principal de una landing page.
        Presenta el mensaje más importante y una llamada a la acción.
      */}
      <section className="hero-section text-center">
        <div className="container">
          <h1 className="display-4 fw-bold mb-4">Encuentra tu bicicleta ideal</h1>
          <p className="lead mb-4">
            Explora nuestro catálogo completo de bicicletas de carretera, montaña, ciudad y eléctricas.
            Calidad garantizada en las mejores marcas.
          </p>

          {/*
            Link lleva al usuario al catálogo sin recargar la página.
            Es la acción principal de la portada.
          */}
          <Link to="/bikes" className="btn btn-light btn-lg px-5 rounded-pill shadow-sm">
            Ver catálogo completo
          </Link>
        </div>
      </section>

      {/*
        Esta segunda sección resume beneficios o características de la tienda.
        Aunque no hay lógica compleja, se usa una cuadrícula de Bootstrap para organizar
        tres tarjetas en columnas.
      */}
      <section className="container py-5 text-center">
        <div className="row g-4">
          <div className="col-md-4">
            <div className="card h-100 border-0 shadow-sm p-4">
              <h3 className="h5 fw-bold">Las mejores marcas</h3>
              <p className="text-muted">Trabajamos con Trek, Specialized, Giant, Canyon y Scott.</p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card h-100 border-0 shadow-sm p-4">
              <h3 className="h5 fw-bold">Variedad de tipos</h3>
              <p className="text-muted">Carretera, montaña, gravel, ciudad y modelos eléctricos (e-bikes).</p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card h-100 border-0 shadow-sm p-4">
              <h3 className="h5 fw-bold">Diseño usable</h3>
              <p className="text-muted">Filtra, busca y ordena fácilmente para encontrar exactamente lo que necesitas.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
