const FOOTER_LINKS = ['Servicios', 'Nosotros', 'Contacto']
const LEGAL_LINKS = ['Política de privacidad', 'Términos de uso']

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-corp-darker border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <span className="text-white font-bold text-xl tracking-widest">FUTNE</span>
            <p className="text-white/30 text-xs mt-1">Soluciones &amp; Aplicaciones Tecnológicas</p>
          </div>

          <div className="flex flex-wrap justify-center gap-6">
            {FOOTER_LINKS.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="text-white/40 hover:text-white/70 text-sm transition-colors duration-200"
              >
                {link}
              </a>
            ))}
            {LEGAL_LINKS.map((link) => (
              <a
                key={link}
                href="#"
                className="text-white/40 hover:text-white/70 text-sm transition-colors duration-200"
              >
                {link}
              </a>
            ))}
          </div>

          <p className="text-white/30 text-xs">
            &copy; {year} Futne. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}
