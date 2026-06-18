const STATS = [
  { value: '+50', label: 'Proyectos entregados' },
  { value: '+8', label: 'Años de experiencia' },
  { value: '100%', label: 'Foco en resultados' },
]

export default function Hero() {
  return (
    <section className="relative min-h-screen bg-corp-dark flex items-center overflow-hidden">
      {/* Geometric decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full border border-corp-accent/10" />
        <div className="absolute -top-16 -right-16 w-56 h-56 rounded-full border border-corp-accent/15" />
        <div className="absolute bottom-24 -left-24 w-80 h-80 rounded-full bg-corp-accent/5" />
        <div className="absolute top-1/2 right-1/4 w-2 h-2 bg-corp-accent/60 rounded-full" />
        <div className="absolute top-1/3 right-1/3 w-1 h-1 bg-white/30 rounded-full" />
        <svg
          className="absolute bottom-0 right-0 opacity-[0.04] w-[560px] h-[560px]"
          viewBox="0 0 560 560"
        >
          <rect
            x="180" y="180" width="200" height="200"
            fill="none" stroke="#0EA5E9" strokeWidth="1"
            transform="rotate(45 280 280)"
          />
          <rect
            x="130" y="130" width="300" height="300"
            fill="none" stroke="#0EA5E9" strokeWidth="0.5"
            transform="rotate(45 280 280)"
          />
        </svg>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 bg-corp-accent/10 border border-corp-accent/20 rounded-full px-4 py-1.5 mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-corp-accent animate-pulse" />
            <span className="text-corp-accent text-xs font-semibold tracking-wider uppercase">
              Soluciones Tecnológicas Empresariales
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
            Transformamos tu empresa con{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-corp-accent to-blue-400">
              tecnología a medida
            </span>
          </h1>

          <p className="text-white/60 text-lg sm:text-xl leading-relaxed mb-10 max-w-2xl">
            En Futne desarrollamos soluciones de software y aplicaciones tecnológicas que
            optimizan procesos, reducen costos y aceleran el crecimiento de empresas medianas y grandes.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#contacto"
              className="bg-corp-accent hover:bg-corp-accentDark text-white font-semibold px-8 py-4 rounded-md text-center transition-colors duration-200 text-sm sm:text-base"
            >
              Comenzar un proyecto
            </a>
            <a
              href="#servicios"
              className="border border-white/20 hover:border-white/40 text-white/80 hover:text-white font-medium px-8 py-4 rounded-md text-center transition-colors duration-200 text-sm sm:text-base"
            >
              Ver servicios
            </a>
          </div>

          <div className="mt-16 grid grid-cols-3 gap-8 border-t border-white/10 pt-10">
            {STATS.map((stat) => (
              <div key={stat.label}>
                <div className="text-2xl sm:text-3xl font-bold text-corp-accent">{stat.value}</div>
                <div className="text-white/50 text-xs sm:text-sm mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
