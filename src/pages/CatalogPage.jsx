import { useState } from 'react';
import productsData from '../data/products.json';
import ProductCard from '../components/ProductCard';

function normalizeSearch(value) {
  return value.trim().normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
}

export default function CatalogPage({ onOpenDetails }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [sortBy, setSortBy] = useState('default');

  // Let's support both the dynamic ones and the requested filter examples beautifully
  const categories = ["Todos", "Amigurumis", "Colección Lunar", "Criaturas Sagradas", "Regalos", "Gatos", "Coleccionables"];

  // Filtering
  const normalizedSearchTerm = normalizeSearch(searchTerm);
  const filteredProducts = productsData.filter((product) => {
    // Search Term matches name or description
    const matchesSearch = [product.name, product.shortDescription, product.fullDescription]
      .some((value) => normalizeSearch(value).includes(normalizedSearchTerm));

    // Category Filter mapping
    let matchesCategory = true;
    if (selectedCategory !== 'Todos') {
      if (selectedCategory === 'Amigurumis') {
        // Primary category is Amigurumis, so all of them are amigurumis
        matchesCategory = true;
      } else if (selectedCategory === 'Colección Lunar' || selectedCategory === 'Criaturas Sagradas') {
        matchesCategory = product.category === selectedCategory;
      } else if (selectedCategory === 'Regalos') {
        // Matches if it's featured or mentions "regalo"
        matchesCategory = product.fullDescription.toLowerCase().includes('regalo') || 
                          product.shortDescription.toLowerCase().includes('regalo') ||
                          product.isFeatured;
      } else if (selectedCategory === 'Gatos') {
        // Matches if it mentions cats or feline/mascota, or we can show cat-themed ones
        matchesCategory = product.fullDescription.toLowerCase().includes('gato') || 
                          product.shortDescription.toLowerCase().includes('gato') ||
                          product.name.toLowerCase().includes('gato');
      } else if (selectedCategory === 'Coleccionables') {
        // Collectibles are basically all of them
        matchesCategory = true;
      } else {
        matchesCategory = product.category === selectedCategory;
      }
    }

    return matchesSearch && matchesCategory;
  });

  // Sorting
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'low-to-high') {
      return a.price - b.price;
    }
    if (sortBy === 'high-to-low') {
      return b.price - a.price;
    }
    return 0; // Default
  });

  return (
    <main id="main-content" tabIndex={-1} className="flex-grow py-12 sm:py-16 bg-neutral-warmWhite">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto mb-12">
          <span className="font-accent text-xs font-semibold tracking-wider text-brand-earth uppercase">
            Colección Completa
          </span>
          <h1 className="font-heading text-4xl sm:text-5xl text-brand-earth font-normal">
            Catálogo Completo
          </h1>
          <p className="font-body text-base text-brand-brown leading-relaxed max-w-2xl mx-auto">
            Explora todas nuestras figuras artísticas tejidas a crochet mediante técnicas circulares japonesas. Cada una posee un carácter único y está lista para acompañar tus historias.
          </p>
        </div>

        {/* Catalog Controls (Search, Category Filter, Sorting) */}
        <div className="bg-neutral-lightGray/10 border border-neutral-lightGray/40 rounded-2xl p-6 sm:p-8 space-y-6 mb-12 shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
            
            {/* Search Input */}
            <div className="md:col-span-8 relative">
              <label htmlFor="search" className="sr-only">Buscar amigurumi</label>
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <svg className="h-5 w-5 text-brand-earth/40" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <input
                id="search"
                type="text"
                placeholder="Buscar por nombre o descripción..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-11 pr-4 py-3 bg-neutral-warmWhite border border-brand-earth rounded-xl font-body text-sm text-brand-earth placeholder-brand-earth focus:border-brand-earth transition-colors"
              />
            </div>

            {/* Price Sorting */}
            <div className="md:col-span-4 w-full min-w-0">
              <label htmlFor="sort" className="sr-only">Ordenar por precio</label>
              <select
                id="sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full pl-4 pr-10 py-3 bg-neutral-warmWhite border border-brand-earth rounded-xl font-body text-sm text-brand-earth focus:border-brand-earth transition-colors appearance-none cursor-pointer"
                style={{
                  backgroundImage: `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='%237F6953' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><polyline points='6 9 12 15 18 9'></polyline></svg>")`,
                  backgroundRepeat: 'no-repeat',
                  backgroundPosition: 'right 12px center',
                  backgroundSize: '16px'
                }}
              >
                <option value="default">Por defecto</option>
                <option value="low-to-high">Precio: Menor a Mayor</option>
                <option value="high-to-low">Precio: Mayor a Menor</option>
              </select>
            </div>
          </div>

          {/* Category/Collection Tabs */}
          <div className="border-t border-neutral-lightGray/30 pt-6">
            <span className="block font-accent text-xs font-semibold text-brand-brown uppercase tracking-wider mb-3">
              Colecciones y Categorías
            </span>
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={selectedCategory === cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`font-accent text-xs font-semibold uppercase tracking-wider px-5 py-2.5 rounded-full border transition-all duration-200 cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-brand-earth text-neutral-warmWhite border-brand-earth shadow-sm shadow-brand-coral/10'
                      : 'bg-neutral-warmWhite text-brand-earth border-neutral-lightGray/60 hover:border-brand-coral hover:text-brand-brown'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Product Grid / Results */}
        <p role="status" aria-live="polite" aria-atomic="true" className="font-body text-sm text-brand-earth mb-6">
          {sortedProducts.length > 0
            ? `${sortedProducts.length} ${sortedProducts.length === 1 ? 'producto encontrado' : 'productos encontrados'}`
            : 'No se encontraron productos. Intenta ajustar tus filtros.'}
        </p>
        {sortedProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {sortedProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onOpenDetails={onOpenDetails}
              />
            ))}
          </div>
        ) : (
          /* Empty State */
          <div className="text-center py-16 px-4 bg-neutral-lightGray/10 border border-dashed border-neutral-lightGray/50 rounded-2xl max-w-md mx-auto">
            <svg className="w-12 h-12 text-brand-earth/30 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <h3 className="font-heading text-lg text-brand-earth mb-2">No se encontraron productos</h3>
            <p className="font-body text-xs text-brand-brown">
              No hay amigurumis que coincidan con la búsqueda o la colección seleccionada. Intenta ajustar tus filtros.
            </p>
          </div>
        )}
      </div>
    </main>
  );
}
