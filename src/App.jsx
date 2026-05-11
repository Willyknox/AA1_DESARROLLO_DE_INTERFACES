// Routes y Route vienen de React Router.
// Sirven para definir qué componente/página se debe mostrar según la URL actual.
import { Routes, Route } from 'react-router-dom';

// Componentes comunes que aparecen en toda la aplicación.
// Header se muestra arriba y Footer abajo independientemente de la página visitada.
import Header from './components/Header';
import Footer from './components/Footer';

// Páginas principales de la aplicación.
// Cada una representa una "pantalla" o ruta distinta.
import HomePage from './pages/HomePage';
import BikesPage from './pages/BikesPage';
import BikeDetailPage from './pages/BikeDetailPage';
import './App.css';

function App() {
  return (
    // app-container actúa como contenedor general de la aplicación.
    // Es útil para aplicar estilos globales de layout, por ejemplo que el footer
    // quede abajo o que toda la app tenga una estructura común.
    <div className="app-container">
      {/*
        Header queda fuera de <Routes>, por eso se ve en todas las páginas.
        Si lo metiéramos dentro de una ruta concreta, solo aparecería en esa ruta.
      */}
      <Header />

      {/*
        La etiqueta <main> marca semánticamente la zona principal de contenido.
        Esto ayuda tanto a accesibilidad como a organización del HTML.
      */}
      <main>
        {/*
          Routes funciona como un "selector" de páginas:
          mira la URL actual del navegador y renderiza únicamente la Route que coincida.
        */}
        <Routes>
          {/*
            path="/" es la portada. Cuando el usuario entra en la raíz de la web,
            React Router muestra el componente HomePage.
          */}
          <Route path="/" element={<HomePage />} />

          {/*
            path="/bikes" muestra el catálogo completo de bicicletas.
            Aquí se cargan datos, se buscan bicis, se filtra por marca y se ordena por precio.
          */}
          <Route path="/bikes" element={<BikesPage />} />

          {/*
            path="/bikes/:id" es una ruta dinámica.
            Los dos puntos indican que "id" es una variable de la URL.
            Ejemplo: /bikes/4 hará que id valga "4" dentro de BikeDetailPage.
          */}
          <Route path="/bikes/:id" element={<BikeDetailPage />} />
        </Routes>
      </main>

      {/* Footer también queda fuera de Routes, así que aparece en todas las páginas. */}
      <Footer />
    </div>
  );
}

// Exportamos App para poder importarlo en main.jsx, donde se monta en el DOM.
export default App;
