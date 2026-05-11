import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { bikeService } from '../services/bikeService';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';

export default function BikeDetailPage() {
  /*
    useParams permite leer los parámetros dinámicos de la URL.

    En App.jsx definimos esta ruta:
    /bikes/:id

    La parte :id significa que React Router guardará ese fragmento de la URL
    en una variable llamada id.

    Ejemplo:
    - URL: /bikes/2
    - id: "2"

    Ojo: normalmente los parámetros de URL llegan como texto, aunque parezcan números.
  */
  const { id } = useParams();

  // bike guardará la bicicleta concreta recibida desde la API.
  // Empieza en null porque al entrar en la página todavía no hemos cargado los datos.
  const [bike, setBike] = useState(null);

  // loading indica si seguimos esperando la respuesta de la API.
  const [loading, setLoading] = useState(true);

  // error guardará un mensaje si la bicicleta no existe o si falla la conexión.
  const [error, setError] = useState(null);

  /*
    Este useEffect se encarga de cargar los detalles de una bicicleta.

    Su dependencia es [id]. Eso significa:
    - Ejecuta el efecto al montar la página.
    - Vuelve a ejecutarlo si cambia el id de la URL.

    Esto sería útil si el usuario pasa de /bikes/1 a /bikes/2 sin recargar toda la app.
  */
  useEffect(() => {
    const fetchBike = async () => {
      try {
        // Activamos el estado de carga antes de llamar a la API.
        setLoading(true);

        // Pedimos al servicio una bicicleta concreta usando el id de la ruta.
        const data = await bikeService.getBikeById(id);

        // Guardamos la bicicleta recibida. Al cambiar el estado, React volverá a renderizar.
        setBike(data);

        // Si la petición ha ido bien, limpiamos cualquier error anterior.
        setError(null);
      } catch (err) {
        // Si bikeService lanza un error, lo guardamos para mostrarlo en pantalla.
        setError(err.message);
      } finally {
        // Tanto si funciona como si falla, al terminar ya no estamos cargando.
        setLoading(false);
      }
    };

    // Ejecutamos la función asíncrona que acabamos de definir.
    fetchBike();
  }, [id]);

  /*
    Renderizado condicional para estados especiales:

    - Mientras carga: spinner.
    - Si hay error: componente de error con botón de vuelta.
    - Si por alguna razón no hay bike y tampoco hay error, no renderizamos nada.

    Este último caso es defensivo. Normalmente no debería ocurrir, pero evita que el
    componente intente acceder a propiedades como bike.image cuando bike es null.
  */
  if (loading) return <LoadingSpinner message="Cargando detalles de la bicicleta..." />;
  if (error) return <ErrorMessage message={error} showBackButton />;
  if (!bike) return null;

  // Mapa de colores para los badges de tipo.
  // La clave es el tipo de bicicleta que viene de la API y el valor es una clase de Bootstrap.
  // Por ejemplo, si bike.type es "mountain", badgeColor será "success" y se aplicará
  // la clase bg-success.
  const typeColors = {
    road: 'primary',
    mountain: 'success',
    city: 'info',
    gravel: 'warning',
    fitness: 'secondary'
  };

  // Si el tipo no aparece en el mapa, usamos "dark" como color por defecto.
  const badgeColor = typeColors[bike.type] || 'dark';

  return (
    <div className="container py-5">
      {/*
        Link permite navegar internamente sin recargar la página completa.
        Es preferible a <a href="..."> en aplicaciones con React Router.
      */}
      <Link to="/bikes" className="btn btn-outline-secondary mb-4">
        &larr; Volver al catálogo
      </Link>

      {/*
        Bootstrap usa el sistema de filas y columnas:
        - row crea una fila.
        - col-md-6 significa que en pantallas medianas o grandes cada columna ocupa
          la mitad del ancho.
        Así ponemos imagen a la izquierda y datos a la derecha.
      */}
      <div className="row">
        <div className="col-md-6 mb-4">
          {/*
            alt={bike.model} mejora la accesibilidad: describe la imagen para lectores
            de pantalla y también aparece si la imagen no carga.
          */}
          <img src={bike.image} alt={bike.model} className="img-fluid rounded shadow-sm w-100" />
        </div>

        <div className="col-md-6">
          {/* Mostramos los campos principales de la bicicleta obtenida desde la API. */}
          <h1 className="fw-bold">{bike.model}</h1>
          <h4 className="text-muted mb-4">{bike.brand}</h4>

          {/*
            toLocaleString('es-ES') formatea el número según el formato español.
            Por ejemplo, 1299 puede mostrarse como "1299" o "1.299" según el valor.
          */}
          <h2 className="text-primary fw-bold mb-4">{bike.price.toLocaleString('es-ES')} €</h2>

          {/*
            Los badges resumen datos importantes de forma visual:
            tipo, tamaño de rueda, año y si es eléctrica.
          */}
          <div className="d-flex flex-wrap gap-2 mb-4">
            <span className={`badge bg-${badgeColor}`}>{bike.type}</span>
            <span className="badge bg-info text-dark">{bike.wheelSize}"</span>
            <span className="badge bg-light text-dark border">{bike.year}</span>

            {/*
              Renderizado condicional corto:
              si bike.ebike es true, se muestra el badge "E-Bike".
              si bike.ebike es false, React no muestra nada en esta posición.
            */}
            {bike.ebike && <span className="badge bg-warning text-dark">E-Bike</span>}
          </div>

          <h5 className="fw-bold mt-4">Descripción</h5>
          <p className="lead">{bike.description}</p>

          {/*
            Este botón ahora mismo es solo visual: no tiene onClick ni navegación.
            En una versión futura podría abrir un formulario, enviar un email o iniciar
            un proceso de compra.
          */}
          <button className="btn btn-primary btn-lg mt-4 w-100">Contactar para comprar</button>
        </div>
      </div>
    </div>
  );
}
