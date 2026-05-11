import { useState, useEffect, useMemo } from 'react';
import { bikeService } from '../services/bikeService';
import BikeCard from '../components/BikeCard';
import SearchBar from '../components/SearchBar';
import FilterBar from '../components/FilterBar';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import EmptyState from '../components/EmptyState';
import ResultsCount from '../components/ResultsCount';

export default function BikesPage() {
  /*
    En React, un "estado" es un dato que pertenece al componente y que puede cambiar
    con el tiempo. Cuando cambia un estado, React vuelve a renderizar el componente
    para que la interfaz muestre el valor actualizado.

    useState devuelve dos cosas:
    1. El valor actual del estado.
    2. Una función para cambiar ese valor.

    Ejemplo:
    const [bikes, setBikes] = useState([]);
    - bikes contiene el array actual de bicicletas.
    - setBikes(...) sirve para sustituir ese array por otro.
    - [] es el valor inicial, porque antes de llamar a la API todavía no tenemos bicis.
  */

  // Lista completa de bicicletas recibida desde la API.
  // Importante: esta lista se guarda "entera". Luego filtramos sobre una copia,
  // para no perder los datos originales cuando el usuario busca o filtra.
  const [bikes, setBikes] = useState([]);

  // Lista de marcas recibida desde la API.
  // Se usa para rellenar el desplegable de "Filtrar por marca".
  const [brands, setBrands] = useState([]);

  // loading indica si la página todavía está cargando datos.
  // Empieza en true porque al entrar en la página aún no se han recibido las bicis.
  const [loading, setLoading] = useState(true);

  // error guarda un mensaje de error si la API falla.
  // Empieza en null porque inicialmente no hay ningún error.
  const [error, setError] = useState(null);

  // Texto escrito por el usuario en la barra de búsqueda.
  // Cada vez que el usuario escribe, SearchBar llama a setSearchTerm.
  const [searchTerm, setSearchTerm] = useState('');

  // Marca seleccionada en el filtro. Si vale '', significa "todas las marcas".
  const [selectedBrand, setSelectedBrand] = useState('');

  // Orden elegido para el precio:
  // - '' significa sin ordenar.
  // - 'asc' significa de menor a mayor precio.
  // - 'desc' significa de mayor a menor precio.
  const [sortOrder, setSortOrder] = useState('');

  /*
    useEffect sirve para ejecutar código cuando ocurre algo en el ciclo de vida
    del componente. En este caso queremos cargar datos cuando la página se monta,
    es decir, cuando BikesPage aparece por primera vez en pantalla.

    El segundo parámetro es []:
    useEffect(() => { ... }, []);

    Ese array vacío significa: "ejecuta este efecto solo una vez al montar".
    Si pusiéramos variables dentro del array, el efecto se repetiría cuando esas
    variables cambiaran.
  */
  useEffect(() => {
    // Definimos una función async dentro del efecto porque useEffect no debe recibir
    // directamente una función async. Por eso se crea fetchData y luego se llama abajo.
    const fetchData = async () => {
      try {
        // Antes de empezar la petición, activamos loading para mostrar el spinner.
        setLoading(true);

        /*
          Promise.all permite ejecutar varias promesas a la vez.

          Aquí pedimos:
          - Todas las bicicletas.
          - Todas las marcas.

          Si hiciéramos primero await getAllBikes() y después await getAllBrands(),
          la segunda petición empezaría solo cuando terminara la primera.
          Con Promise.all ambas empiezan en paralelo, así que la carga puede ser más rápida.
        */
        const [bikesData, brandsData] = await Promise.all([
          bikeService.getAllBikes(),
          bikeService.getAllBrands()
        ]);

        // Guardamos los datos recibidos en el estado.
        // Esto provoca que React vuelva a pintar la página, ahora con las bicis reales.
        setBikes(bikesData);
        setBrands(brandsData);

        // Si la carga ha funcionado, limpiamos cualquier error anterior.
        setError(null);
      } catch (err) {
        // Si algo falla en cualquiera de las dos peticiones, guardamos el mensaje.
        // Luego, más abajo, si error tiene valor, mostramos <ErrorMessage />.
        setError(err.message);
      } finally {
        // finally se ejecuta tanto si todo sale bien como si falla.
        // Lo usamos para quitar el spinner al terminar la carga.
        setLoading(false);
      }
    };

    // Aquí lanzamos realmente la carga de datos.
    fetchData();
  }, []);

  /*
    useMemo memoriza el resultado de un cálculo.

    ¿Por qué lo usamos aquí?
    Porque filtrar y ordenar puede hacerse muchas veces. useMemo le dice a React:
    "calcula filteredAndSortedBikes solo cuando cambie alguno de estos valores:
    bikes, searchTerm, selectedBrand o sortOrder".

    Si cambia otra cosa que no afecta al catálogo, React puede reutilizar el resultado
    anterior en vez de recalcularlo.
  */
  const filteredAndSortedBikes = useMemo(() => {
    /*
      Creamos una copia del array con [...bikes].

      Esto es importante porque sort() modifica el array original. Si ordenáramos
      directamente bikes.sort(...), estaríamos alterando el estado original, y en React
      conviene tratar el estado como inmutable: no se cambia directamente, se crea una
      nueva versión.
    */
    let result = [...bikes];

    // 1. FILTRADO POR TEXTO DE BÚSQUEDA
    if (searchTerm) {
      /*
        Convertimos el texto a minúsculas para hacer una búsqueda no sensible
        a mayúsculas/minúsculas.

        Así, si el usuario escribe "trek", también encontrará "Trek".
      */
      const lowercasedTerm = searchTerm.toLowerCase();

      /*
        filter crea un nuevo array con solo los elementos que cumplen una condición.

        Para cada bike comprobamos dos campos:
        - bike.model: el modelo de la bicicleta.
        - bike.brand: la marca.

        includes(...) devuelve true si el texto buscado aparece dentro del campo.
      */
      result = result.filter(bike =>
        bike.model.toLowerCase().includes(lowercasedTerm) ||
        bike.brand.toLowerCase().includes(lowercasedTerm)
      );
    }

    // 2. FILTRADO POR MARCA
    if (selectedBrand) {
      /*
        Si selectedBrand no está vacío, dejamos solo las bicicletas cuya marca coincide.
        La comparación es exacta porque el select usa valores de marca reales que vienen
        de la API, por ejemplo "Trek" o "Specialized".
      */
      result = result.filter(bike => bike.brand === selectedBrand);
    }

    // 3. ORDENACIÓN POR PRECIO
    if (sortOrder === 'asc') {
      /*
        Orden ascendente: de más barata a más cara.

        La función (a, b) => a.price - b.price le dice a sort cómo comparar dos bicis:
        - Si el resultado es negativo, a va antes que b.
        - Si es positivo, b va antes que a.
        - Si es 0, mantienen su orden relativo.
      */
      result.sort((a, b) => a.price - b.price);
    } else if (sortOrder === 'desc') {
      // Orden descendente: de más cara a más barata.
      result.sort((a, b) => b.price - a.price);
    }

    // Devolvemos el array final, después de aplicar búsqueda, filtro y ordenación.
    return result;
  }, [bikes, searchTerm, selectedBrand, sortOrder]);

  // Esta función restaura todos los controles a su valor inicial.
  // Se pasa al componente EmptyState para que el usuario pueda limpiar filtros
  // cuando no hay resultados.
  const handleClearFilters = () => {
    setSearchTerm('');
    setSelectedBrand('');
    setSortOrder('');
  };

  /*
    Renderizado condicional:
    antes de mostrar el catálogo comprobamos estados especiales.

    1. Si loading es true, mostramos el spinner.
    2. Si hay error, mostramos el mensaje de error.
    3. Si no hay loading ni error, mostramos la página normal.

    Este patrón evita enseñar una pantalla incompleta mientras los datos todavía
    se están cargando.
  */
  if (loading) return <LoadingSpinner message="Cargando catálogo..." />;
  if (error) return <ErrorMessage message={error} />;

  return (
    <div className="container py-5">
      <h2 className="fw-bold mb-4">Catálogo de Bicicletas</h2>

      {/*
        SearchBar es un componente controlado:
        - Recibe searchTerm como valor actual.
        - Recibe setSearchTerm como función para actualizarlo.

        Cuando el usuario escribe, SearchBar llama a onSearchChange(...),
        y eso actualiza el estado searchTerm en esta página.
      */}
      <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />

      {/*
        FilterBar recibe datos y funciones desde BikesPage.
        Esto se llama "levantar el estado" o "state lifting": el estado vive en el
        componente padre porque afecta a varios componentes y al resultado del catálogo.
      */}
      <FilterBar
        brands={brands}
        selectedBrand={selectedBrand}
        onBrandChange={setSelectedBrand}
        sortOrder={sortOrder}
        onSortChange={setSortOrder}
      />

      {/* Mostramos cuántas bicicletas quedan después de aplicar filtros y orden. */}
      <ResultsCount count={filteredAndSortedBikes.length} />

      {/*
        Otro ejemplo de renderizado condicional:
        - Si no hay resultados, mostramos EmptyState.
        - Si sí hay resultados, mostramos la cuadrícula de tarjetas.
      */}
      {filteredAndSortedBikes.length === 0 ? (
        <EmptyState onClearFilters={handleClearFilters} />
      ) : (
        <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
          {/*
            map transforma el array de bicicletas en un array de componentes visuales.
            Por cada bicicleta se crea una columna con una BikeCard dentro.

            key={bike.id} ayuda a React a identificar cada elemento de la lista.
            Sin key, React puede tener problemas para actualizar listas de forma eficiente.
          */}
          {filteredAndSortedBikes.map(bike => (
            <div className="col" key={bike.id}>
              <BikeCard bike={bike} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
