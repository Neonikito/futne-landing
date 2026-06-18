export default function CTASection() {
  return (
    <section id="contacto" className="bg-white py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-corp-dark to-[#112233] rounded-2xl px-8 py-16 sm:px-16 text-center relative overflow-hidden">
          <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
            <div className="absolute -top-10 -left-10 w-40 h-40 rounded-full border border-corp-accent/15" />
            <div className="absolute -bottom-10 -right-10 w-64 h-64 rounded-full border border-corp-accent/10" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[480px] h-[480px] rounded-full bg-corp-accent/[0.04] blur-3xl" />
          </div>

          <div className="relative">
            <span className="text-corp-accent text-sm font-semibold tracking-widest uppercase">
              Empecemos a trabajar juntos
            </span>
            <h2 className="mt-4 text-3xl sm:text-4xl font-bold text-white max-w-2xl mx-auto leading-tight">
              ¿Tenés un proyecto en mente? Hablemos.
            </h2>
            <p className="mt-4 text-white/60 max-w-xl mx-auto">
              Contanos tu desafío y te proponemos una solución. Sin compromisos, sin costos iniciales.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="mailto:contacto@futne.com"
                className="bg-corp-accent hover:bg-corp-accentDark text-white font-semibold px-8 py-4 rounded-md transition-colors duration-200 text-sm"
              >
                Escribinos ahora
              </a>
              <a
                href="tel:+541100000000"
                className="border border-white/20 hover:border-white/40 text-white/80 hover:text-white font-medium px-8 py-4 rounded-md transition-colors duration-200 text-sm"
              >
                Llamarnos
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
