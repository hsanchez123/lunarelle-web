import { useState, useEffect, useCallback } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import DetailModal from './components/DetailModal';
import Home from './pages/Home';
import CatalogPage from './pages/CatalogPage';
import './App.css';

// ScrollToHash component to handle anchor navigation and smooth scrolling across pages
function ScrollToHash() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      // Small timeout to allow the target element to mount if coming from another page
      const timer = setTimeout(() => {
        const id = hash.replace('#', '');
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
      return () => clearTimeout(timer);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [pathname, hash]);

  return null;
}

export default function App() {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const closeDetails = useCallback(() => setSelectedProduct(null), []);

  return (
    <div className="min-h-screen bg-neutral-warmWhite text-brand-earth flex flex-col">
      <a href="#main-content" className="skip-link">Saltar al contenido principal</a>
      {/* Scroll manager */}
      <ScrollToHash />

      {/* Global persistent Header */}
      <Header />
      
      {/* Route Switcher */}
      <Routes>
        <Route path="/" element={<Home onOpenDetails={setSelectedProduct} />} />
        <Route path="/catalogo" element={<CatalogPage onOpenDetails={setSelectedProduct} />} />
        <Route path="*" element={
          <main id="main-content" tabIndex={-1} className="flex-grow py-16 sm:py-20 px-4 text-center">
            <div className="max-w-2xl mx-auto space-y-6">
              <p className="font-accent text-sm text-brand-brown">404 · Página no encontrada</p>
              <h1 className="font-heading text-3xl sm:text-4xl">Este rincón aún no tiene una historia</h1>
              <p className="font-body text-brand-brown leading-relaxed">
                No encontramos la página que buscas. Puedes volver al inicio o descubrir un detalle tejido con cariño en nuestro catálogo.
              </p>
              <nav aria-label="Enlaces para continuar" className="flex flex-wrap justify-center gap-6 font-accent">
                <Link to="/" className="underline underline-offset-4 hover:text-brand-brown transition-colors">Inicio</Link>
                <Link to="/catalogo" className="underline underline-offset-4 hover:text-brand-brown transition-colors">Catálogo</Link>
              </nav>
            </div>
          </main>
        } />
      </Routes>

      {/* Global persistent Footer */}
      <Footer />

      {/* Interactive Detail Modal (Accessible from both Home and CatalogPage) */}
      {selectedProduct && (
        <DetailModal 
          product={selectedProduct} 
          onClose={closeDetails}
        />
      )}
    </div>
  );
}
