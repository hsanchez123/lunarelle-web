export default function Footer() {
  return (
    <footer className="bg-brand-earth text-neutral-warmWhite font-body py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 pb-10 border-b border-neutral-warmWhite/10">
          
          {/* Brand/Logo Column */}
          <div className="md:col-span-5 space-y-4">
            <span className="font-logo text-3xl tracking-wider text-neutral-warmWhite block">
              Lunarelle
            </span>
            <p className="font-body text-sm text-neutral-warmWhite leading-relaxed max-w-sm">
              Pequeños detalles artesanales tejidos a mano para acompañar, regalar y conservar tus momentos más especiales. Creados con cariño, paciencia y dedicación.
            </p>
            <p className="font-accent text-xs text-neutral-warmWhite italic">
              "Detalles que cuentan historias."
            </p>
          </div>

          {/* Core Values / Information Column */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="font-heading text-lg text-neutral-warmWhite font-medium">
              Políticas y Cuidados
            </h4>
            <ul className="space-y-2 text-sm text-neutral-warmWhite">
              <li>
                <a href="#envios" className="hover:text-neutral-warmWhite hover:underline decoration-brand-coral underline-offset-4 transition-colors duration-200">
                  Envíos en Lima Metropolitana
                </a>
              </li>
              <li>
                <a href="#cuidados" className="hover:text-neutral-warmWhite hover:underline decoration-brand-coral underline-offset-4 transition-colors duration-200">
                  Cuidado del Amigurumi
                </a>
              </li>
              <li>
                <a href="#terminos" className="hover:text-neutral-warmWhite hover:underline decoration-brand-coral underline-offset-4 transition-colors duration-200">
                  Términos y Cancelaciones
                </a>
              </li>
            </ul>
          </div>

          {/* Social Links Column */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="font-heading text-lg text-neutral-warmWhite font-medium">
              Acompáñanos en Redes
            </h4>
            <p className="text-sm text-neutral-warmWhite">
              Sigue de cerca nuestro proceso creativo y las nuevas colecciones que tejemos para ti.
            </p>
            <div className="flex space-x-4 pt-1">
              {/* Instagram */}
              <a
                href="https://instagram.com/lunarelle"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-neutral-warmWhite/20 flex items-center justify-center text-neutral-warmWhite hover:bg-neutral-warmWhite hover:text-brand-earth hover:border-neutral-warmWhite transition-all duration-300"
                aria-label="Siguenos en Instagram"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.01 3.71.054 1.14.051 1.918.23 2.594.492.7.273 1.293.637 1.884 1.227.59.59.955 1.184 1.227 1.884.263.677.441 1.455.493 2.594.041.925.052 1.279.052 3.71s-.01 2.784-.052 3.71c-.052 1.14-.23 1.918-.492 2.594a4.822 4.822 0 01-3.11 3.11c-.677.263-1.455.441-2.594.493-.925.041-1.279.052-3.71.052s-2.784-.01-3.71-.052c-1.14-.052-1.918-.23-2.594-.492a4.822 4.822 0 01-3.11-3.11c-.263-.677-.441-1.455-.493-2.594C2.01 14.784 2 14.43 2 12s.01-2.784.054-3.71c.051-1.14.23-1.918.492-2.594a4.822 4.822 0 013.11-3.11c.677-.263 1.455-.441 2.594-.493.925-.041 1.279-.052 3.71-.052zm0 1.8c-2.4 0-2.716.01-3.664.053-.873.04-1.348.186-1.663.308a3.023 3.023 0 00-1.1 1.1c-.122.315-.268.79-.308 1.663C5.51 9.284 5.5 9.6 5.5 12s.01 2.716.053 3.664c.04.873.186 1.348.308 1.663a3.023 3.023 0 001.1 1.1c.315.122.79.268 1.663.308.948.043 1.264.053 3.664.053s2.716-.01 3.664-.053c.873-.04 1.348-.186 1.663-.308a3.023 3.023 0 001.1-1.1c.122-.315.268-.79.308-1.663.043-.948.053-1.264.053-3.664s-.01-2.716-.053-3.664c-.04-.873-.186-1.348-.308-1.663a3.023 3.023 0 00-1.1-1.1c-.315-.122-.79-.268-1.663-.308-.948-.043-1.264-.053-3.664-.053zm0 3.2a5 5 0 100 10 5 5 0 000-10zm0 8.2a3.2 3.2 0 110-6.4 3.2 3.2 0 010 6.4zm5.3-8.3a1.2 1.2 0 11-2.4 0 1.2 1.2 0 012.4 0z" clipRule="evenodd" />
                </svg>
              </a>

              {/* Facebook */}
              <a
                href="https://facebook.com/lunarelle"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-neutral-warmWhite/20 flex items-center justify-center text-neutral-warmWhite hover:bg-neutral-warmWhite hover:text-brand-earth hover:border-neutral-warmWhite transition-all duration-300"
                aria-label="Siguenos en Facebook"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
                </svg>
              </a>

              {/* Pinterest */}
              <a
                href="https://pinterest.com/lunarelle"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-neutral-warmWhite/20 flex items-center justify-center text-neutral-warmWhite hover:bg-neutral-warmWhite hover:text-brand-earth hover:border-neutral-warmWhite transition-all duration-300"
                aria-label="Siguenos en Pinterest"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path fillRule="evenodd" d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.41 7.61 11.175-.102-.947-.19-2.4 0-3.439.174-.937 1.12-4.755 1.12-4.755s-.285-.572-.285-1.417c0-1.327.77-2.318 1.726-2.318.814 0 1.207.61 1.207 1.343 0 .819-.52 2.043-.79 3.178-.225.95.477 1.724 1.41 1.724 1.69 0 2.99-1.783 2.99-4.356 0-2.278-1.637-3.87-3.97-3.87-2.704 0-4.29 2.03-4.29 4.124 0 .816.313 1.693.705 2.169.078.093.088.175.064.275-.07.29-.226.924-.257 1.05-.042.17-.138.206-.319.123-1.192-.556-1.936-2.304-1.936-3.707 0-3.02 2.195-5.798 6.33-5.798 3.322 0 5.903 2.372 5.903 5.53 0 3.303-2.083 5.96-4.976 5.96-1.166 0-2.263-.605-2.637-1.32l-.718 2.735c-.26 1.002-.962 2.257-1.43 3.027 1.12.348 2.307.537 3.535.537 6.62 0 11.986-5.37 11.986-11.988C24.002 5.367 18.636 0 12.017 0z" clipRule="evenodd" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row justify-between items-center pt-8 text-xs text-neutral-warmWhite space-y-4 sm:space-y-0">
          <p>
            &copy; {new Date().getFullYear()} Lunarelle. Todos los derechos reservados.
          </p>
          <p className="flex items-center space-x-1">
            <span>Hecho con gratitud y dedicación desde Lima, Perú</span>
            <span aria-hidden="true" className="text-brand-coral">♥</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
