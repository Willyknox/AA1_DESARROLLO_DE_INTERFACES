// React es la librería principal que nos permite crear interfaces mediante componentes.
// Aunque en este archivo no usamos directamente JSX con el nombre "React",
// se importa porque forma parte del entorno habitual de una aplicación React.
import React from 'react'

// ReactDOM es el paquete que conecta React con el DOM real del navegador.
// Dicho de forma sencilla: React calcula qué debe mostrarse y ReactDOM lo pinta
// dentro del HTML que recibe el navegador.
import ReactDOM from 'react-dom/client'

// BrowserRouter habilita la navegación por rutas en una aplicación React.
// Gracias a este componente podremos tener URLs como "/", "/bikes" o "/bikes/3"
// sin recargar la página completa como haría una web tradicional.
import { BrowserRouter } from 'react-router-dom'

// App es el componente principal de nuestra aplicación. Dentro de él se organizan
// la cabecera, el contenido principal, las rutas y el pie de página.
import App from './App.jsx'

// Importamos los estilos globales de la aplicación. Estos CSS afectan a la apariencia
// general de la web y complementan las clases de Bootstrap usadas en los componentes.
import './index.css'
import './App.css'

// document.getElementById('root') busca en index.html el elemento con id="root".
// Ese div es el "contenedor vacío" donde React va a montar toda nuestra aplicación.
//
// createRoot(...) crea la raíz de React. A partir de aquí React controla lo que se
// renderiza dentro de ese nodo del DOM.
ReactDOM.createRoot(document.getElementById('root')).render(
  // React.StrictMode es una herramienta de desarrollo. No cambia lo que ve el usuario,
  // pero ayuda a detectar posibles problemas. En desarrollo puede ejecutar algunas
  // comprobaciones extra para avisarnos de malas prácticas.
  <React.StrictMode>
    {/*
      BrowserRouter envuelve toda la aplicación porque las rutas se usan en varias partes:
      - En App.jsx, con <Routes> y <Route>, para decidir qué página se muestra.
      - En componentes como Header o BikeCard, con <Link>, para navegar sin recargar.

      Si no envolviéramos App con BrowserRouter, React Router no sabría gestionar esas rutas.
    */}
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>,
)
