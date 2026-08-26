import ProductCard from './ProductCard';
import productsData from '../data/products.json';

export default function ProductGrid({ activeCategory = 'all', onOpenDetails }) {
  const filteredProducts = activeCategory === 'all' 
    ? productsData 
    : productsData.filter(p => p.category === activeCategory);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
      {filteredProducts.map((product) => (
        <ProductCard 
          key={product.id} 
          product={product} 
          onOpenDetails={onOpenDetails} 
        />
      ))}
    </div>
  );
}
