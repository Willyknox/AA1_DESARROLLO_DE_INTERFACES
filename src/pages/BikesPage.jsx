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
  const [bikes, setBikes] = useState([]);
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Estados para búsqueda, filtro y ordenación
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedBrand, setSelectedBrand] = useState('');
  const [sortOrder, setSortOrder] = useState(''); // 'asc' o 'desc'

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        // Cargamos bicis y marcas en paralelo
        const [bikesData, brandsData] = await Promise.all([
          bikeService.getAllBikes(),
          bikeService.getAllBrands()
        ]);
        setBikes(bikesData);
        setBrands(brandsData);
        setError(null);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  // Lógica reactiva de filtrado y búsqueda (se ejecuta cuando cambian los datos o filtros)
  const filteredAndSortedBikes = useMemo(() => {
    let result = [...bikes];

    // 1. Filtrar por búsqueda de texto (modelo o marca)
    if (searchTerm) {
      const lowercasedTerm = searchTerm.toLowerCase();
      result = result.filter(bike => 
        bike.model.toLowerCase().includes(lowercasedTerm) || 
        bike.brand.toLowerCase().includes(lowercasedTerm)
      );
    }

    // 2. Filtrar por marca seleccionada
    if (selectedBrand) {
      result = result.filter(bike => bike.brand === selectedBrand);
    }

    // 3. Ordenar por precio
    if (sortOrder === 'asc') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortOrder === 'desc') {
      result.sort((a, b) => b.price - a.price);
    }

    return result;
  }, [bikes, searchTerm, selectedBrand, sortOrder]);

  const handleClearFilters = () => {
    setSearchTerm('');
    setSelectedBrand('');
    setSortOrder('');
  };

  if (loading) return <LoadingSpinner message="Cargando catálogo..." />;
  if (error) return <ErrorMessage message={error} />;

  return (
    <div className="container py-5">
      <h2 className="fw-bold mb-4">Catálogo de Bicicletas</h2>
      
      <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />
      
      <FilterBar 
        brands={brands} 
        selectedBrand={selectedBrand} 
        onBrandChange={setSelectedBrand}
        sortOrder={sortOrder}
        onSortChange={setSortOrder}
      />
      
      <ResultsCount count={filteredAndSortedBikes.length} />

      {filteredAndSortedBikes.length === 0 ? (
        <EmptyState onClearFilters={handleClearFilters} />
      ) : (
        <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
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
