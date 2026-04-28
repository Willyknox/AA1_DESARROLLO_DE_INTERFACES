const API_URL = 'http://localhost:3001';

export const bikeService = {
  async getAllBikes() {
    try {
      const response = await fetch(`${API_URL}/bikes`);
      if (!response.ok) throw new Error('Error al obtener las bicicletas');
      return await response.json();
    } catch (error) {
      throw new Error(error.message || 'Error de conexión');
    }
  },

  async getBikeById(id) {
    try {
      const response = await fetch(`${API_URL}/bikes/${id}`);
      if (!response.ok) {
        if (response.status === 404) throw new Error('Bicicleta no encontrada');
        throw new Error('Error al obtener la bicicleta');
      }
      return await response.json();
    } catch (error) {
      throw new Error(error.message || 'Error de conexión');
    }
  },

  async getAllBrands() {
    try {
      const response = await fetch(`${API_URL}/brands`);
      if (!response.ok) throw new Error('Error al obtener las marcas');
      return await response.json();
    } catch (error) {
      throw new Error(error.message || 'Error de conexión');
    }
  }
};
