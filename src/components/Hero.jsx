import sunburst from '../assets/sunburst.png'

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative max-w-7xl mx-auto px-4 sm:px-8 py-8 md:py-16 flex flex-col items-center overflow-hidden scroll-mt-24"
    >
      {/* ===== Mobile layout ===== */}
      <div className="md:hidden w-full flex flex-col items-center gap-8 relative">
        <div className="absolute inset-0 grid-pattern opacity-10 pointer-events-none"></div>

        <p className="font-label text-[10px] uppercase tracking-[0.3em] text-primary opacity-80 relative z-10">
          Ebook · Guia Prático
        </p>

        <h1 className="font-headline text-5xl sm:text-6xl font-bold leading-none text-center relative z-10">
          <span className="text-on-surface">Claude para</span>
          <span className="text-primary block -mt-1 italic">Profissionais</span>
        </h1>

        <div className="relative z-10 w-28 h-28">
          <img alt="Estrela" className="w-full h-full object-contain" src={sunburst} />
        </div>

        <p className="font-body text-base text-center text-secondary leading-relaxed relative z-10 max-w-md">
          Automatize <span className="text-on-surface font-bold">5 horas de trabalho</span> por
          semana usando o Claude — sem saber programar.
        </p>

        <div className="bg-surface-container/80 backdrop-blur-md border border-outline-variant/30 px-6 py-4 rounded-2xl shadow-xl relative z-10">
          <p className="font-label text-xs uppercase tracking-widest text-secondary text-center">
            PDF + 50 prompts prontos · Acesso imediato
          </p>
        </div>
      </div>

      {/* ===== Desktop layout ===== */}
      <div className="hidden md:flex w-full relative min-h-[520px] items-center justify-center">
        <div className="absolute inset-0 grid-pattern opacity-10 pointer-events-none"></div>

        <div className="relative w-full max-w-5xl flex flex-col items-center justify-center text-center gap-8">
          <p className="font-label text-xs uppercase tracking-[0.4em] text-primary opacity-80">
            Ebook · Guia Prático para Profissionais Liberais
          </p>

          <div className="flex items-center gap-10">
            <div className="w-40 h-40 relative">
              <img alt="Estrela" className="w-full h-full object-contain" src={sunburst} />
            </div>
            <div className="flex flex-col text-left">
              <h1 className="font-headline text-7xl lg:text-8xl font-bold leading-none">
                <span className="text-on-surface">Claude para</span>
                <span className="text-primary block italic -mt-2">Profissionais</span>
              </h1>
            </div>
          </div>

          <p className="font-body text-lg lg:text-xl text-secondary leading-relaxed max-w-2xl">
            Automatize <span className="text-on-surface font-bold">5 horas de trabalho</span> por
            semana usando a IA mais inteligente do mercado — sem saber programar, sem enrolação,
            sem precisar ser técnico.
          </p>

          <div className="flex items-center gap-4 pt-2">
            <span className="font-label text-xs uppercase tracking-widest text-secondary bg-surface-container/80 backdrop-blur-md border border-outline-variant/30 px-4 py-2 rounded-full">
              PDF
            </span>
            <span className="font-label text-xs uppercase tracking-widest text-secondary bg-surface-container/80 backdrop-blur-md border border-outline-variant/30 px-4 py-2 rounded-full">
              50 prompts prontos
            </span>
            <span className="font-label text-xs uppercase tracking-widest text-secondary bg-surface-container/80 backdrop-blur-md border border-outline-variant/30 px-4 py-2 rounded-full">
              Acesso imediato
            </span>
          </div>
        </div>
      </div>

      {/* ===== CTA ===== */}
      <div className="mt-12 md:mt-16 flex flex-col items-center gap-6 md:gap-8 z-10 w-full">
        <a
          href="#checkout"
          className="bg-primary hover:bg-on-primary-container text-white w-full sm:w-auto px-8 sm:px-12 py-5 md:py-6 rounded-xl font-label text-base md:text-lg transition-all flex items-center justify-center gap-4 shadow-2xl hover:scale-105 active:scale-95 duration-300"
        >
          Quero meu ebook por R$ 47 <span className="material-symbols-outlined">arrow_forward</span>
        </a>
        <p className="max-w-xl text-center font-body text-sm text-secondary italic opacity-70 px-2">
          O guia direto ao ponto que ensina você a delegar as tarefas repetitivas do seu trabalho
          para o Claude — em menos de 2 horas de leitura.
        </p>
      </div>
    </section>
  )
}
