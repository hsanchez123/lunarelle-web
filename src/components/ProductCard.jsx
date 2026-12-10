/**
 * Helper to render stylized organic CSS placeholders for amigurumis
 * matching the brand character palette.
 */
const ProductPlaceholder = ({ id }) => {
  switch (id) {
    case 'lumi-espiritu-lunar':
      return (
        <div className="relative w-full h-48 bg-amber-50/70 rounded-2xl flex items-center justify-center overflow-hidden border border-amber-100/30">
          <div className="absolute w-24 h-24 rounded-full bg-amber-100/60 blur-xl animate-pulse" />
          <div className="relative flex flex-col items-center space-y-2">
            <svg className="w-16 h-16 text-amber-500/80" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m12.728 0l-.707-.707M6.343 6.343l-.707-.707M12 8a4 4 0 100 8 4 4 0 000-8z" />
            </svg>
            <span className="font-accent text-[10px] font-semibold uppercase tracking-wider text-amber-700">Espíritu Lunar</span>
          </div>
        </div>
      );
    case 'nesta-guardian-bosque':
      return (
        <div className="relative w-full h-48 bg-emerald-50/70 rounded-2xl flex items-center justify-center overflow-hidden border border-emerald-100/30">
          <div className="absolute w-24 h-24 rounded-full bg-emerald-100/60 blur-xl" />
          <div className="relative flex flex-col items-center space-y-2">
            <svg className="w-16 h-16 text-emerald-600/75" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21V10m0-8c-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4-1.79-4-4-4z" />
            </svg>
            <span className="font-accent text-[10px] font-semibold uppercase tracking-wider text-emerald-800">Guardián del Bosque</span>
          </div>
        </div>
      );
    case 'sora-viajero-estrellas':
      return (
        <div className="relative w-full h-48 bg-indigo-50/70 rounded-2xl flex items-center justify-center overflow-hidden border border-indigo-100/30">
          <div className="absolute w-24 h-24 rounded-full bg-indigo-100/50 blur-xl animate-pulse" />
          <div className="relative flex flex-col items-center space-y-2">
            <svg className="w-16 h-16 text-indigo-500/80" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.907c.961 0 1.36 1.24.588 1.81l-3.97 2.883a1 1 0 00-.364 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.971-2.883a1 1 0 00-1.18 0l-3.97 2.883c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.364-1.118L2.49 10.1c-.773-.57-.373-1.81.588-1.81h4.906a1 1 0 00.951-.69l1.519-4.674z" />
            </svg>
            <span className="font-accent text-[10px] font-semibold uppercase tracking-wider text-indigo-700">Viajero Estelar</span>
          </div>
        </div>
      );
    case 'milo-zorro-otono':
      return (
        <div className="relative w-full h-48 bg-orange-50/70 rounded-2xl flex items-center justify-center overflow-hidden border border-orange-100/30">
          <div className="absolute w-24 h-24 rounded-full bg-orange-100/60 blur-xl" />
          <div className="relative flex flex-col items-center space-y-2">
            <svg className="w-16 h-16 text-orange-600/85" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.263 15.918a9 9 0 0015.474 0M12 3v9m0 0l-3-3m3 3l3-3" />
            </svg>
            <span className="font-accent text-[10px] font-semibold uppercase tracking-wider text-orange-800">Zorro de Otoño</span>
          </div>
        </div>
      );
    default:
      return (
        <div className="relative w-full h-48 bg-neutral-100 rounded-2xl flex items-center justify-center border border-neutral-200">
          <svg className="w-12 h-12 text-brand-earth/40" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
          </svg>
        </div>
      );
  }
};

export default function ProductCard({ product, onOpenDetails }) {
  if (!product) return null;

  return (
    <article className="group bg-neutral-warmWhite rounded-2xl border border-neutral-lightGray/50 overflow-hidden shadow-sm hover:shadow-md hover:border-brand-coral/30 transition-all duration-300 flex flex-col h-full">
      {/* Visual Container */}
      <div className="p-4 bg-neutral-lightGray/10">
        <ProductPlaceholder id={product.id} />
      </div>

      {/* Product Content */}
      <div className="p-6 flex-grow flex flex-col justify-between space-y-4">
        <div className="space-y-2">
          <div className="flex justify-between items-start gap-2">
            <span className="font-accent text-[10px] font-bold tracking-wider text-brand-earth uppercase">
              {product.category}
            </span>
            <span className="font-heading text-lg font-medium text-brand-earth">
              S/ {product.price.toFixed(2)}
            </span>
          </div>
          <h3 className="font-heading text-xl text-brand-earth group-hover:text-brand-brown transition-colors">
            {product.name}
          </h3>
          <p className="font-body text-xs text-brand-brown line-clamp-3 leading-relaxed">
            {product.shortDescription}
          </p>
        </div>

        {/* CTA Button */}
        <button
          type="button"
          aria-haspopup="dialog"
          onClick={(event) => {
            event.currentTarget.focus({ preventScroll: true });
            onOpenDetails?.(product);
          }}
          className="w-full mt-4 bg-brand-earth hover:bg-brand-brown text-neutral-warmWhite font-accent text-xs font-bold uppercase tracking-widest py-3 rounded-xl transition-all duration-300 shadow-md shadow-brand-coral/10 hover:shadow-lg"
        >
          Ver detalles
        </button>
      </div>
    </article>
  );
}
