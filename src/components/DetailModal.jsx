import { useLayoutEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import WhatsAppButton from './WhatsAppButton';

/**
 * Large stylized organic CSS placeholder for the modal,
 * scaled up to offer a visually rich experience.
 */
const ModalProductPlaceholder = ({ id }) => {
  switch (id) {
    case 'lumi-espiritu-lunar':
      return (
        <div className="relative w-full h-64 md:h-full min-h-[240px] bg-amber-50/70 rounded-2xl flex items-center justify-center overflow-hidden border border-amber-100/30">
          <div className="absolute w-40 h-40 rounded-full bg-amber-100/60 blur-2xl animate-pulse" />
          <div className="relative flex flex-col items-center space-y-3">
            <svg className="w-24 h-24 text-amber-500/85" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m12.728 0l-.707-.707M6.343 6.343l-.707-.707M12 8a4 4 0 100 8 4 4 0 000-8z" />
            </svg>
            <span className="font-accent text-xs font-bold uppercase tracking-wider text-amber-800">Espíritu Lunar</span>
          </div>
        </div>
      );
    case 'nesta-guardian-bosque':
      return (
        <div className="relative w-full h-64 md:h-full min-h-[240px] bg-emerald-50/70 rounded-2xl flex items-center justify-center overflow-hidden border border-emerald-100/30">
          <div className="absolute w-40 h-40 rounded-full bg-emerald-100/60 blur-2xl" />
          <div className="relative flex flex-col items-center space-y-3">
            <svg className="w-24 h-24 text-emerald-600/80" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21V10m0-8c-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4-1.79-4-4-4z" />
            </svg>
            <span className="font-accent text-xs font-bold uppercase tracking-wider text-emerald-900">Guardián del Bosque</span>
          </div>
        </div>
      );
    case 'sora-viajero-estrellas':
      return (
        <div className="relative w-full h-64 md:h-full min-h-[240px] bg-indigo-50/70 rounded-2xl flex items-center justify-center overflow-hidden border border-indigo-100/30">
          <div className="absolute w-40 h-40 rounded-full bg-indigo-100/50 blur-2xl animate-pulse" />
          <div className="relative flex flex-col items-center space-y-3">
            <svg className="w-24 h-24 text-indigo-500/85" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.907c.961 0 1.36 1.24.588 1.81l-3.97 2.883a1 1 0 00-.364 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.971-2.883a1 1 0 00-1.18 0l-3.97 2.883c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.364-1.118L2.49 10.1c-.773-.57-.373-1.81.588-1.81h4.906a1 1 0 00.951-.69l1.519-4.674z" />
            </svg>
            <span className="font-accent text-xs font-bold uppercase tracking-wider text-indigo-800">Viajero Estelar</span>
          </div>
        </div>
      );
    case 'milo-zorro-otono':
      return (
        <div className="relative w-full h-64 md:h-full min-h-[240px] bg-orange-50/70 rounded-2xl flex items-center justify-center overflow-hidden border border-orange-100/30">
          <div className="absolute w-40 h-40 rounded-full bg-orange-100/60 blur-2xl" />
          <div className="relative flex flex-col items-center space-y-3">
            <svg className="w-24 h-24 text-orange-600/85" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.263 15.918a9 9 0 0015.474 0M12 3v9m0 0l-3-3m3 3l3-3" />
            </svg>
            <span className="font-accent text-xs font-bold uppercase tracking-wider text-orange-900">Zorro de Otoño</span>
          </div>
        </div>
      );
    default:
      return (
        <div className="relative w-full h-64 md:h-full min-h-[240px] bg-neutral-100 rounded-2xl flex items-center justify-center border border-neutral-200">
          <svg className="w-16 h-16 text-brand-earth/40" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
          </svg>
        </div>
      );
  }
};

/**
 * DetailModal component displaying comprehensive product details in an elegant,
 * accessible, and highly-styled overlay modal.
 * 
 * @param {Object} props
 * @param {Object} props.product - The product object to display.
 * @param {Function} props.onClose - Callback triggered to close the modal.
 */
export default function DetailModal({ product, onClose }) {
  const dialogRef = useRef(null);

  useLayoutEffect(() => {
    if (!product) return;

    const dialog = dialogRef.current;
    const opener = document.activeElement;
    const appRoot = document.getElementById('root');
    const previousInert = appRoot.inert;
    const previousOverflow = document.body.style.overflow;
    const getFocusableElements = () => Array.from(dialog.querySelectorAll(
      'a[href], button, input, select, textarea, [tabindex]'
    )).filter((element) => element.tabIndex >= 0
      && !element.matches(':disabled')
      && !element.closest('[inert]')
      && element.getClientRects().length > 0);

    const focusFirst = () => (getFocusableElements()[0] || dialog).focus({ preventScroll: true });
    focusFirst();
    // The portal stays outside #root so the dialog itself remains interactive.
    appRoot.inert = true;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      } else if (event.key === 'Tab') {
        const focusableElements = getFocusableElements();
        const first = focusableElements[0];
        const last = focusableElements[focusableElements.length - 1];
        if (!first) {
          event.preventDefault();
          dialog.focus();
        } else if (event.shiftKey && (document.activeElement === first || document.activeElement === dialog)) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && (document.activeElement === last || document.activeElement === dialog)) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    const containFocus = (event) => {
      if (!dialog.contains(event.target)) focusFirst();
    };
    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('focusin', containFocus);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('focusin', containFocus);
      appRoot.inert = previousInert;
      document.body.style.overflow = previousOverflow;
      if (opener?.isConnected) opener.focus({ preventScroll: true });
    };
  }, [onClose, product]);

  if (!product) return null;

  return createPortal(
    <div 
      className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-brand-earth/60 backdrop-blur-md"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      {/* Modal Content Box */}
      <div 
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        tabIndex={-1}
        className="bg-neutral-warmWhite border border-neutral-lightGray/60 rounded-3xl max-w-4xl w-full max-h-[calc(100dvh-2rem)] overflow-hidden shadow-2xl relative flex flex-col"
      >
        {/* Close control remains visible while the product content scrolls. */}
        <div className="flex justify-end shrink-0 p-3 pb-1">
          <button
            type="button"
            onClick={onClose}
            className="p-2 bg-neutral-warmWhite hover:bg-brand-earth hover:text-neutral-warmWhite text-brand-earth rounded-full transition-colors shadow-sm"
            aria-label="Cerrar detalles"
          >
            <svg aria-hidden="true" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="min-h-0 overflow-y-auto overscroll-contain">
          <div className="flex flex-col md:flex-row">
            {/* Left Side: Visual Showcase */}
            <div className="w-full md:w-[42%] shrink-0 p-6 md:p-8 bg-neutral-lightGray/10 flex flex-col justify-center">
              <ModalProductPlaceholder id={product.id} />
            </div>

            {/* Product details and CTA share the same scroll area on every screen size. */}
            <div className="w-full md:w-[58%] min-w-0 p-6 md:p-8 flex flex-col justify-between border-t md:border-t-0 md:border-l border-neutral-lightGray/40">
              <div className="space-y-6">
                {/* Header section */}
                <div>
                  <span className="font-accent text-xs font-bold tracking-wider text-brand-earth uppercase">
                    {product.category}
                  </span>
                  <div className="flex flex-wrap justify-between items-baseline gap-4 mt-1">
                    <h2 id="modal-title" className="font-heading text-2xl md:text-3xl font-semibold text-brand-earth">
                      {product.name}
                    </h2>
                    <span className="font-heading text-xl md:text-2xl font-bold text-brand-earth whitespace-nowrap">
                      S/ {product.price.toFixed(2)}
                    </span>
                  </div>
                </div>

                {/* Description */}
                <div className="space-y-2">
                  <h3 className="font-accent text-xs font-semibold uppercase tracking-wider text-brand-brown">
                    Nuestra Historia
                  </h3>
                  <p className="font-body text-sm text-brand-brown leading-relaxed">
                    {product.fullDescription}
                  </p>
                </div>

                {/* Materials Checklist */}
                <div className="space-y-3">
                  <h3 className="font-accent text-xs font-semibold uppercase tracking-wider text-brand-brown">
                    Materiales con Alma
                  </h3>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-body text-brand-earth">
                    {product.materials.map((material, idx) => (
                      <li key={idx} className="flex items-center gap-2">
                        <svg aria-hidden="true" className="w-4 h-4 text-brand-coral shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                        <span>{material}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Process Details */}
                <div className="space-y-2 pb-2">
                  <h3 className="font-accent text-xs font-semibold uppercase tracking-wider text-brand-brown">
                    El Proceso Artesanal
                  </h3>
                  <p className="font-body text-xs text-brand-brown leading-relaxed italic bg-neutral-lightGray/10 p-3 rounded-xl border-l-2 border-brand-coral/50">
                    {product.processDetails}
                  </p>
                </div>
              </div>

              {/* Call to Action: WhatsApp Order button */}
              <div className="pt-6 border-t border-neutral-lightGray/30 flex flex-col items-center gap-4">
                <p className="text-[11px] font-body text-brand-brown leading-snug text-center sm:text-left max-w-[240px]">
                  Cada pieza se confecciona individualmente. Haz clic para coordinar tu adopción personalizada.
                </p>
                <WhatsAppButton
                  whatsappMessage={product.whatsappMessage}
                  className="w-full"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
