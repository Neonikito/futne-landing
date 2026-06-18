const REASONS = [
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
      </svg>
    ),
    title: 'Experiencia comprobada',
    description:
      'Más de 8 años desarrollando soluciones tecnológicas para empresas de distintos sectores. Conocemos los desafíos reales del negocio.',
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    title: 'Equipos ágiles y enfocados',
    description:
      'Metodologías ágiles que garantizan entregas iterativas, feedback continuo y adaptación rápida a los cambios del negocio.',
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    title: 'Alianza estratégica',
    description:
      'No somos un proveedor más: somos un socio tecnológico que entiende tu modelo de negocio y crece junto con tu empresa.',
  },
]

export default function WhyUs() {
  return (
    <section id="nosotros" className="bg-corp-dark py-24 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-corp-accent/20 to-transparent" />
        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-corp-accent/20 to-transparent" />
        <div className="absolute -right-32 top-1/2 -translate-y-1/2 w-64 h-64 rounded-full border border-corp-accent/10" />
        <div className="absolute -left-16 top-1/4 w-32 h-32 rounded-full bg-corp-accent/5" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-corp-accent text-sm font-semibold tracking-widest uppercase">
            Por qué elegirnos
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-white">
            El socio tecnológico que tu empresa necesita
          </h2>
          <p className="mt-4 text-white/50 max-w-2xl mx-auto">
            Combinamos experiencia técnica con comprensión profunda del negocio para entregar
            soluciones que generan impacto real.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {REASONS.map((reason) => (
            <div
              key={reason.title}
              className="bg-white/5 border border-white/10 rounded-xl p-8 hover:bg-white/[0.08] hover:border-corp-accent/30 transition-all duration-300"
            >
              <div className="text-corp-accent mb-5">{reason.icon}</div>
              <h3 className="text-white font-semibold text-lg mb-3">{reason.title}</h3>
              <p className="text-white/50 text-sm leading-relaxed">{reason.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
