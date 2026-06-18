const SERVICES = [
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
      </svg>
    ),
    title: 'Desarrollo de Software',
    description:
      'Diseñamos y desarrollamos aplicaciones web y móviles a medida, adaptadas a los procesos y objetivos de tu organización.',
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
      </svg>
    ),
    title: 'Transformación Digital',
    description:
      'Acompañamos a tu empresa en el proceso de digitalización: desde el relevamiento de procesos hasta la implementación de nuevas tecnologías.',
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
    title: 'Consultoría Tecnológica',
    description:
      'Analizamos tu arquitectura actual y diseñamos una hoja de ruta tecnológica alineada a tus objetivos de negocio.',
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
    title: 'Integraciones y APIs',
    description:
      'Conectamos tus sistemas existentes con nuevas plataformas mediante integraciones robustas y APIs seguras y escalables.',
  },
]

export default function Services() {
  return (
    <section id="servicios" className="bg-white py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-corp-accent text-sm font-semibold tracking-widest uppercase">
            Nuestros servicios
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-corp-dark">
            Soluciones para cada etapa de tu negocio
          </h2>
          <p className="mt-4 text-gray-500 max-w-2xl mx-auto">
            Cubrimos todo el ciclo de vida del software: desde el análisis y diseño hasta
            el despliegue, soporte y evolución continua.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map((service) => (
            <div
              key={service.title}
              className="group border border-gray-100 rounded-xl p-6 hover:border-corp-accent/30 hover:shadow-lg hover:shadow-corp-accent/5 transition-all duration-300"
            >
              <div className="w-12 h-12 bg-corp-accent/10 rounded-lg flex items-center justify-center text-corp-accent mb-5 group-hover:bg-corp-accent group-hover:text-white transition-all duration-300">
                {service.icon}
              </div>
              <h3 className="text-corp-dark font-semibold text-base mb-2">{service.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
