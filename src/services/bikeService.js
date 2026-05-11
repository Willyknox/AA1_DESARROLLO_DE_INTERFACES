// URL base de la API local.
// En este proyecto se usa json-server, que normalmente se ejecuta en el puerto 3001.
// Por ejemplo, si pedimos `${API_URL}/bikes`, realmente pedimos:
// http://localhost:3001/bikes
const API_URL = 'http://localhost:3001';

// bikeService agrupa en un único objeto todas las funciones que hablan con la API.
// Esto es una buena práctica porque evita repartir fetch(...) por muchos componentes.
// Así, si mañana cambia la URL o la forma de pedir datos, lo tocamos aquí y no en toda la app.
export const bikeService = {
  // async indica que esta función trabaja de forma asíncrona.
  // Es decir, no devuelve los datos inmediatamente: primero tiene que esperar la respuesta
  // del servidor. Por eso dentro usamos await.
  async getAllBikes() {
    try {
      // fetch hace una petición HTTP al servidor.
      // Aquí pedimos la colección completa de bicicletas al endpoint /bikes.
      const response = await fetch(`${API_URL}/bikes`);

      // response.ok es true cuando el servidor responde con un código de éxito,
      // por ejemplo 200. Si fuese 404, 500, etc., ok sería false.
      // Lanzamos un Error para que el catch lo capture y la página pueda mostrar
      // un mensaje claro al usuario.
      if (!response.ok) throw new Error('Error al obtener las bicicletas');

      // response.json() convierte la respuesta JSON del servidor en un objeto/array
      // de JavaScript que React puede usar.
      return await response.json();
    } catch (error) {
      // El catch se ejecuta si ocurre cualquier problema:
      // - El servidor no está encendido.
      // - La URL no responde.
      // - Hemos lanzado manualmente un Error porque response.ok era false.
      // Volvemos a lanzar un Error para que el componente que llamó a getAllBikes()
      // pueda decidir cómo mostrarlo en pantalla.
      throw new Error(error.message || 'Error de conexión');
    }
  },

  async getBikeById(id) {
    try {
      // Esta petición usa el id recibido desde la ruta dinámica /bikes/:id.
      // Si id es "3", la URL será http://localhost:3001/bikes/3.
      const response = await fetch(`${API_URL}/bikes/${id}`);

      if (!response.ok) {
        // Tratamos el 404 de forma especial porque significa que la bicicleta concreta
        // no existe. Es más didáctico y útil mostrar "Bicicleta no encontrada" que
        // un error genérico.
        if (response.status === 404) throw new Error('Bicicleta no encontrada');

        // Para otros errores HTTP usamos un mensaje más general.
        throw new Error('Error al obtener la bicicleta');
      }

      // Si todo ha ido bien, devolvemos la bicicleta ya convertida de JSON a objeto JS.
      return await response.json();
    } catch (error) {
      // Igual que antes, normalizamos el error para que BikeDetailPage pueda guardarlo
      // en su estado y enseñarlo con el componente ErrorMessage.
      throw new Error(error.message || 'Error de conexión');
    }
  },

  async getAllBrands() {
    try {
      // Pedimos la lista de marcas. Esta lista se usa para crear las opciones del select
      // en el componente FilterBar.
      const response = await fetch(`${API_URL}/brands`);

      // Si la API responde con error, paramos el flujo normal lanzando una excepción.
      if (!response.ok) throw new Error('Error al obtener las marcas');

      // Devolvemos las marcas como array de JavaScript.
      return await response.json();
    } catch (error) {
      // Si algo falla, enviamos un Error hacia la página que llamó al servicio.
      throw new Error(error.message || 'Error de conexión');
    }
  }
};
