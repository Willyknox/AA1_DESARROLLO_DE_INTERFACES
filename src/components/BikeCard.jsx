import { Link } from 'react-router-dom';

// BikeCard es un componente reutilizable.
// Recibe una única prop llamada bike, que representa una bicicleta concreta.
// Cada vez que BikesPage hace un map sobre el catálogo, crea una BikeCard distinta.
export default function BikeCard({ bike }) {
  /*
    Este objeto relaciona cada tipo de bicicleta con un color de Bootstrap.

    La idea es separar la decisión visual de la parte JSX:
    - Si bike.type es "road", usamos "primary".
    - Si bike.type es "mountain", usamos "success".
    - etc.

    Después construiremos una clase como bg-primary, bg-success, bg-info...
    Esto también aplica el principio Gestalt de similitud: elementos del mismo tipo
    tienen un aspecto parecido y el usuario los identifica más rápido.
  */
  const typeColors = {
    road: 'primary',
    mountain: 'success',
    city: 'info',
    gravel: 'warning',
    fitness: 'secondary'
  };

  // Si el tipo de bicicleta no está en typeColors, usamos 'dark' como valor seguro.
  // Así evitamos que badgeColor sea undefined y que la clase CSS quede mal formada.
  const badgeColor = typeColors[bike.type] || 'dark';

  return (
    // h-100 hace que todas las tarjetas de una misma fila puedan tener la misma altura.
    <div className="card bike-card h-100">
      {/*
        loading="lazy" indica al navegador que no cargue la imagen hasta que sea necesaria.
        Esto mejora el rendimiento si hay muchas tarjetas en el catálogo.
      */}
      <img src={bike.image} className="card-img-top" alt={bike.model} loading="lazy" />

      {/*
        d-flex flex-column convierte el cuerpo de la tarjeta en una columna flexible.
        Esto permite colocar el botón abajo con mt-auto, aunque unas tarjetas tengan
        más texto que otras.
      */}
      <div className="card-body d-flex flex-column">
        <div className="d-flex justify-content-between align-items-start mb-2">
          <h5 className="card-title fw-bold mb-0">{bike.model}</h5>

          {/*
            Las plantillas con backticks permiten construir una clase dinámica.
            Si badgeColor vale "primary", la clase final será "badge bg-primary".
          */}
          <span className={`badge bg-${badgeColor}`}>{bike.type}</span>
        </div>

        {/*
          Gestalt: proximidad.
          Agrupamos marca y precio porque son información relacionada.
          flex-grow-1 ayuda a que esta zona ocupe el espacio disponible antes del botón.
        */}
        <div className="bike-info mb-3 flex-grow-1">
          <p className="card-text text-muted mb-1">{bike.brand}</p>
          <h6 className="text-primary fw-bold">{bike.price} €</h6>
        </div>

        {/*
          Link navega a la página de detalle de esta bicicleta.
          Usamos bike.id para generar una URL diferente para cada tarjeta.
          Ejemplo: si bike.id es 5, el enlace será /bikes/5.
        */}
        <Link to={`/bikes/${bike.id}`} className="btn btn-outline-primary w-100 mt-auto">
          Ver detalle
        </Link>
      </div>
    </div>
  );
}
