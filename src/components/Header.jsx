import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-neutral-warmWhite/90 backdrop-blur-md border-b border-neutral-lightGray/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link to="/" className="font-logo text-2xl sm:text-3xl text-brand-coral tracking-wide transition-opacity hover:opacity-90">
              Lunarelle
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8 font-body text-sm font-medium">
            <Link to="/" className="text-brand-earth hover:text-brand-coral transition-colors duration-200">
              Inicio
            </Link>
            <Link to="/#historia" className="text-brand-earth hover:text-brand-coral transition-colors duration-200">
              Nuestra Historia
            </Link>
            <Link to="/catalogo" className="text-brand-earth hover:text-brand-coral transition-colors duration-200">
              Catálogo
            </Link>
            <Link to="/#contacto" className="text-brand-earth hover:text-brand-coral transition-colors duration-200">
              Contacto
            </Link>
          </nav>

          {/* Contact Button / Highlighted CTA */}
          <div className="hidden md:flex items-center">
            <a
              href="https://wa.me/51999999999?text=Hola%20Lunarelle,%20me%20gustaría%20saber%20más%20sobre%20tus%20amigurumis%20personalizados."
              target="_blank"
              rel="noopener noreferrer"
              className="font-accent text-xs font-semibold uppercase tracking-wider text-neutral-warmWhite bg-brand-coral hover:bg-brand-brown px-4 py-2 rounded-full transition-colors duration-300"
            >
              Personaliza tu detalle
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              type="button"
              className="inline-flex items-center justify-center p-2 rounded-md text-brand-earth hover:text-brand-coral hover:bg-neutral-lightGray/30 focus:outline-none transition-colors"
              aria-controls="mobile-menu"
              aria-expanded={isOpen}
            >
              <span className="sr-only">Abrir menú principal</span>
              {isOpen ? (
                <svg className="h-6 width-6" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="h-6 width-6" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`${isOpen ? 'block' : 'hidden'} md:hidden bg-neutral-warmWhite border-t border-neutral-lightGray/40`} id="mobile-menu">
        <div className="px-2 pt-2 pb-4 space-y-1 sm:px-3 font-body text-base font-medium">
          <Link
            to="/"
            onClick={() => setIsOpen(false)}
            className="block px-3 py-2 rounded-md text-brand-earth hover:text-brand-coral hover:bg-neutral-lightGray/20 transition-colors"
          >
            Inicio
          </Link>
          <Link
            to="/#historia"
            onClick={() => setIsOpen(false)}
            className="block px-3 py-2 rounded-md text-brand-earth hover:text-brand-coral hover:bg-neutral-lightGray/20 transition-colors"
          >
            Nuestra Historia
          </Link>
          <Link
            to="/catalogo"
            onClick={() => setIsOpen(false)}
            className="block px-3 py-2 rounded-md text-brand-earth hover:text-brand-coral hover:bg-neutral-lightGray/20 transition-colors"
          >
            Catálogo
          </Link>
          <Link
            to="/#contacto"
            onClick={() => setIsOpen(false)}
            className="block px-3 py-2 rounded-md text-brand-earth hover:text-brand-coral hover:bg-neutral-lightGray/20 transition-colors"
          >
            Contacto
          </Link>
          <div className="pt-4 pb-2 border-t border-neutral-lightGray/40 px-3">
            <a
              href="https://wa.me/51999999999?text=Hola%20Lunarelle,%20me%20gustaría%20saber%20más%20sobre%20tus%20amigurumis%20personalizados."
              target="_blank"
              rel="noopener noreferrer"
              className="block text-center font-accent text-xs font-semibold uppercase tracking-wider text-neutral-warmWhite bg-brand-coral hover:bg-brand-brown px-4 py-2.5 rounded-full transition-colors"
            >
              Personaliza tu detalle
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
