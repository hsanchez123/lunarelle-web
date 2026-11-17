import { useState, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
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

  return (
    <div className="min-h-screen bg-neutral-warmWhite text-brand-earth flex flex-col">
      {/* Scroll manager */}
      <ScrollToHash />

      {/* Global persistent Header */}
      <Header />
      
      {/* Route Switcher */}
      <Routes>
        <Route path="/" element={<Home onOpenDetails={setSelectedProduct} />} />
        <Route path="/catalogo" element={<CatalogPage onOpenDetails={setSelectedProduct} />} />
      </Routes>

      {/* Global persistent Footer */}
      <Footer />

      {/* Interactive Detail Modal (Accessible from both Home and CatalogPage) */}
      {selectedProduct && (
        <DetailModal 
          product={selectedProduct} 
          onClose={() => setSelectedProduct(null)} 
        />
      )}
    </div>
  );
}