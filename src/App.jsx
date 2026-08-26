import { useState } from 'react';
import Header from './components/Header';
import HeroBanner from './components/HeroBanner';
import Footer from './components/Footer';
import ProductGrid from './components/ProductGrid';
import DetailModal from './components/DetailModal';
import productsData from './data/products.json';
import './App.css';

export default function App() {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [activeTab, setActiveTab] = useState('all');

  // Filter categories
  const categories = ['all', ...new Set(productsData.map(p => p.category))];

  return (
    <div className="min-h-screen bg-neutral-warmWhite text-brand-earth flex flex-col">
      <Header />
      
      <main className="flex-grow">
        <div id="inicio">
          <HeroBanner />
        </div>

        {/* Core Values Section */}
        <section id="historia" className="py-16 sm:py-24 bg-neutral-lightGray/10 border-t border-b border-neutral-lightGray/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto space-y-4">
              <span className="font-accent text-xs font-semibold tracking-wider text-brand-coral uppercase">Nuestra Alma</span>
              <h2 className="font-heading text-3xl sm:text-4xl text-brand-earth">Creado a mano con gratitud y empatía</h2>
              <p className="font-body text-base text-brand-brown leading-relaxed">
                Nuestra filosofía radica en crear detalles hechos a mano que las personas quieran conservar y atesorar. 
                Cada costura cuenta una historia y fomenta una conexión de afecto y cuidado con el entorno.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 mt-12 sm:mt-16">
              {[
                { name: 'Gratitud', desc: 'Agradecemos sinceramente cada oportunidad de compartir nuestro arte.' },
                { name: 'Lealtad', desc: 'Fieles a nuestra identidad artesanal y a nuestra comunidad.' },
                { name: 'Compromiso', desc: 'Rigurosidad absoluta en las entregas y en la satisfacción.' },
                { name: 'Confianza', desc: 'Transparencia total y honestidad en todo el proceso de compra.' },
                { name: 'Empatía', desc: 'Trato humano, paciente, respetuoso y cercano hacia cada persona.' }
              ].map((val, idx) => (
                <div key={idx} className="bg-neutral-warmWhite p-6 rounded-2xl border border-neutral-lightGray/40 text-center space-y-2 hover:shadow-md hover:border-brand-coral/20 transition-all duration-300">
                  <div className="w-8 h-8 rounded-full bg-brand-coral/10 text-brand-coral flex items-center justify-center mx-auto font-heading text-sm font-bold">
                    {idx + 1}
                  </div>
                  <h3 className="font-heading text-lg font-medium text-brand-earth pt-2">{val.name}</h3>
                  <p className="font-body text-xs text-brand-brown leading-relaxed">{val.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Product Catalog Section */}
        <section id="catalogo" className="py-20 sm:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center space-y-4 max-w-3xl mx-auto">
              <span className="font-accent text-xs font-semibold tracking-wider text-brand-coral uppercase">Colecciones Especiales</span>
              <h2 className="font-heading text-3xl sm:text-4xl text-brand-earth">Catálogo de Amigurumis</h2>
              <p className="font-body text-base text-brand-brown max-w-2xl mx-auto">
                Explora nuestras criaturas artísticas tejidas a crochet mediante técnicas circulares continuas japonesas.
                Cada una posee su propio temperamento y está lista para acompañar tus historias.
              </p>
            </div>

            {/* Category Filter Tabs */}
            <div className="flex flex-wrap justify-center gap-2 mt-8">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveTab(cat)}
                  className={`font-accent text-xs font-semibold uppercase tracking-wider px-5 py-2.5 rounded-full transition-all duration-200 border ${
                    activeTab === cat
                      ? 'bg-brand-earth text-neutral-warmWhite border-brand-earth'
                      : 'bg-neutral-warmWhite text-brand-earth border-neutral-lightGray/60 hover:border-brand-coral'
                  }`}
                >
                  {cat === 'all' ? 'Ver Todo' : cat}
                </button>
              ))}
            </div>

            {/* Product Grid Component */}
            <div className="mt-12">
              <ProductGrid 
                activeCategory={activeTab} 
                onOpenDetails={(product) => setSelectedProduct(product)} 
              />
            </div>
          </div>
        </section>

        {/* Information & Policies (Friendly Business Rules) */}
        <section id="contacto" className="py-16 sm:py-24 bg-neutral-lightGray/25 border-t border-neutral-lightGray/40">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <div className="text-center space-y-4 mb-12">
              <span className="font-accent text-xs font-semibold tracking-wider text-brand-coral uppercase">Transparencia y Cuidado</span>
              <h2 className="font-heading text-3xl text-brand-earth">Cómo Adoptar un Detalle</h2>
              <p className="font-body text-sm text-brand-brown">
                Nos tomamos con mucha seriedad y paciencia la creación de cada pieza. Aquí te explicamos de manera amigable cómo funciona nuestro flujo y políticas de entrega.
              </p>
            </div>

            <div className="space-y-6">
              <div className="bg-neutral-warmWhite p-6 rounded-2xl border border-neutral-lightGray/40 space-y-3">
                <h3 className="font-heading text-lg text-brand-earth flex items-center space-x-2">
                  <span className="text-brand-coral">✦</span>
                  <span>Flujo Comercial y Pagos</span>
                </h3>
                <p className="font-body text-sm text-brand-brown leading-relaxed">
                  Lunarelle opera mediante un <strong className="font-semibold text-brand-earth">catálogo interactivo con atención humana guiada</strong>. 
                  Una vez que elijas tu detalle, coordinaremos vía Instagram DM o WhatsApp para personalizar los colores y acordar plazos de confección. 
                  Soportamos pagos directos mediante <strong className="font-semibold text-brand-earth">Yape y Efectivo</strong> (en recojo presencial). 
                  Para iniciar la producción, se requiere el pago de un adelanto del 50%.
                </p>
              </div>

              <div className="bg-neutral-warmWhite p-6 rounded-2xl border border-neutral-lightGray/40 space-y-3">
                <h3 className="font-heading text-lg text-brand-earth flex items-center space-x-2">
                  <span className="text-brand-coral">✦</span>
                  <span>Políticas de Envío en Lima</span>
                </h3>
                <p className="font-body text-sm text-brand-brown leading-relaxed">
                  Realizamos envíos a todo Lima mediante mensajeros de total confianza (Rappi Favor o inDrive Entregas), asumiendo el cliente el costo de envío. 
                  También contamos con <strong className="font-semibold text-brand-earth">puntos de recojo gratuitos</strong> coordinados previamente en:
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-medium text-brand-earth bg-neutral-lightGray/20 p-4 rounded-xl">
                  <li>📍 Av. Benavides cdra. 18</li>
                  <li>📍 Mallplaza Angamos</li>
                  <li>📍 Plaza Vea Angamos</li>
                  <li>📍 Estación de Tren María Auxiliadora</li>
                </ul>
              </div>

              <div className="bg-neutral-warmWhite p-6 rounded-2xl border border-neutral-lightGray/40 space-y-3">
                <h3 className="font-heading text-lg text-brand-earth flex items-center space-x-2">
                  <span className="text-brand-coral">✦</span>
                  <span>Política de Cancelaciones</span>
                </h3>
                <p className="font-body text-sm text-brand-brown leading-relaxed">
                  Debido a la naturaleza enteramente hecha a mano y personalizada de cada amigurumi, el importe del adelanto es utilizado para adquirir los insumos finos y asegurar tu cupo de producción. 
                  Por ello, <strong className="font-semibold text-brand-earth">este adelanto no es reembolsable</strong> en caso de cancelaciones por parte del comprador. Agradecemos enormemente tu comprensión y apoyo al arte local.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Interactive Detail Modal */}
      {selectedProduct && (
        <DetailModal 
          product={selectedProduct} 
          onClose={() => setSelectedProduct(null)} 
        />
      )}

      <Footer />
    </div>
  );
}
