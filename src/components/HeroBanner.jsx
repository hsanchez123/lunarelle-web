import { Link } from 'react-router-dom';
import logoImg from '../assets/logo.png';

export default function HeroBanner() {
  return (
    <section className="relative overflow-hidden bg-neutral-warmWhite py-20 sm:py-28 lg:py-36">
      {/* Soft, organic background glow */}
      <div className="absolute top-0 right-0 -z-10 h-[500px] w-[500px] rounded-full bg-brand-coral/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 -z-10 h-[400px] w-[400px] rounded-full bg-brand-brown/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Text Content */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8 text-center lg:text-left">
            <span className="inline-block font-accent text-xs sm:text-sm font-semibold tracking-widest text-brand-earth uppercase bg-brand-coral/10 px-4 py-1.5 rounded-full">
              Tejido con el alma
            </span>
            
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl text-brand-earth font-normal leading-tight">
              Detalles que cuentan <span className="italic text-brand-earth underline decoration-brand-coral decoration-2 underline-offset-4">historias</span>.
            </h1>
            
            <p className="font-body text-base sm:text-lg text-brand-brown leading-relaxed max-w-2xl mx-auto lg:mx-0">
              Cada amigurumi es un pequeño detalle artesanal, tejido a mano con cariño y paciencia. 
              Creadas con hilos de la más alta calidad y una dedicación infinita, nuestras piezas están pensadas para acompañar tus días, decorar tus espacios y convertirse en regalos especiales que querrás conservar y atesorar para siempre.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
              <Link
                to="/catalogo"
                className="font-accent text-sm font-semibold tracking-wider text-neutral-warmWhite bg-brand-earth hover:bg-brand-brown px-8 py-4 rounded-full text-center shadow-md shadow-brand-coral/10 hover:shadow-lg transition-all duration-300"
              >
                Explorar Catálogo Completo
              </Link>
              <Link
                to="/#historia"
                className="font-accent text-sm font-semibold tracking-wider text-brand-earth hover:text-brand-brown px-8 py-4 rounded-full text-center border border-brand-earth/30 hover:border-brand-coral transition-colors duration-300"
              >
                Nuestra dedicación
              </Link>
            </div>
          </div>

          {/* Visual Frame */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 flex items-center justify-center">
              {/* Decorative background shapes */}
              <div className="absolute inset-0 bg-neutral-lightGray/40 rounded-[2rem] rotate-3 -z-10 transition-transform hover:rotate-6 duration-500" />
              <div className="absolute inset-0 bg-brand-coral/10 rounded-[2rem] -rotate-3 -z-10 transition-transform hover:-rotate-1 duration-500" />
              
              {/* Main image container */}
              <div className="w-[90%] h-[90%] bg-neutral-warmWhite rounded-[1.8rem] shadow-xl shadow-brand-brown/5 p-6 sm:p-10 flex items-center justify-center border border-neutral-lightGray/20 hover:scale-105 transition-transform duration-500">
                <img 
                  src={logoImg} 
                  className="w-auto h-auto max-w-[80%] max-h-[80%] object-contain" 
                  alt="Logo Lunarelle" 
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
