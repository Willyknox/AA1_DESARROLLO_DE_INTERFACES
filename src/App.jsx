import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import BikesPage from './pages/BikesPage';
import BikeDetailPage from './pages/BikeDetailPage';
import './App.css';

function App() {
  return (
    <div className="app-container">
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/bikes" element={<BikesPage />} />
          <Route path="/bikes/:id" element={<BikeDetailPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
