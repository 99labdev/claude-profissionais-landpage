import sunburst from '../assets/sunburst.png'

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative max-w-7xl mx-auto px-4 sm:px-8 py-8 md:py-16 scroll-mt-24"
    >
      <div className="absolute inset-0 grid-pattern opacity-10 pointer-events-none"></div>

      {/* Floating "100 VAGAS" badge */}
      <div className="absolute top-4 right-4 sm:top-8 sm:right-8 z-20 rotate-6">
        <div className="bg-primary text-white border-2 border-on-primary-container rounded-2xl px-4 py-2 shadow-2xl">
          <p className="font-label text-[10px] uppercase tracking-widest opacity-80 leading-none">
            Apenas
          </p>
          <p className="font-headline text-2xl md:text-3xl font-bold leading-none mt-1">
            100 VAGAS
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center relative z-10">
        {/* Video embed */}
        <div className="order-2 lg:order-1">
          <div className="relative aspect-video bg-inverse-surface rounded-2xl overflow-hidden border border-outline-variant/30 shadow-2xl">
            {/* Placeholder for video embed — replace src with real video */}
            <div className="absolute inset-0 flex items-center justify-center text-inverse-on-surface">
              <div className="text-center px-6">
                <div className="w-16 h-16 rounded-full bg-primary/90 flex items-center justify-center mx-auto mb-4 shadow-xl">
                  <span className="material-symbols-outlined text-white text-4xl">
                    play_arrow
                  </span>
                </div>
                <p className="font-label text-xs uppercase tracking-widest opacity-70">
                  Vídeo de apresentação
                </p>
                <p className="font-label text-[10px] uppercase tracking-widest opacity-40 mt-1">
                  [embed aqui]
                </p>
              </div>
            </div>
            {/*
              <iframe
                className="absolute inset-0 w-full h-full"
                src="https://www.youtube.com/embed/VIDEO_ID"
                title="Hudson — Imersão Claude para Empresas"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            */}
          </div>
        </div>

        {/* Copy */}
        <div className="order-1 lg:order-2 flex flex-col gap-6">
          <p className="font-label text-[10px] md:text-xs uppercase tracking-[0.3em] text-primary opacity-80">
            Imersão ao vivo · Claude para Empresas e Profissionais
            <span className="block mt-1 opacity-60">Método 99LabDev</span>
          </p>

          <div className="flex items-start gap-4">
            <img
              alt=""
              aria-hidden="true"
              src={sunburst}
              className="w-12 h-12 md:w-16 md:h-16 object-contain mt-2 flex-shrink-0"
            />
            <h1 className="font-headline text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.05]">
              <span className="text-on-surface">Em 4 horas, aprenda a montar um </span>
              <span className="text-primary italic">time de IA</span>
              <span className="text-on-surface"> que trabalha para você</span>
            </h1>
          </div>

          <p className="font-body text-base md:text-lg text-secondary leading-relaxed">
            Você vai sair dessa imersão sabendo configurar{' '}
            <span className="text-on-surface font-bold">Claude Code</span>, Skills rodando e fluxos
            automatizados dentro da sua operação. Ao vivo junto comigo, sem precisar saber
            programar.
          </p>

          {/* Date / Time / Format badges */}
          <div className="flex flex-wrap gap-2">
            {[
              { icon: 'event', label: '2 de maio' },
              { icon: 'schedule', label: '14h às 18h' },
              { icon: 'videocam', label: '100% online' },
              { icon: 'group', label: '100 vagas' },
            ].map((b) => (
              <span
                key={b.label}
                className="inline-flex items-center gap-2 font-label text-[11px] md:text-xs uppercase tracking-widest text-secondary bg-surface-container/80 backdrop-blur-md border border-outline-variant/30 px-3 py-2 rounded-full"
              >
                <span className="material-symbols-outlined text-base text-primary">{b.icon}</span>
                {b.label}
              </span>
            ))}
          </div>

          <div className="flex flex-col gap-3 pt-2">
            <a
              href="#checkout"
              className="bg-primary hover:bg-on-primary-container text-white w-full sm:w-auto px-8 py-5 rounded-xl font-label text-base md:text-lg transition-all flex items-center justify-center gap-3 shadow-2xl hover:scale-[1.02] active:scale-95 duration-300"
            >
              Garantir minha vaga por R$ 47
              <span className="material-symbols-outlined">arrow_forward</span>
            </a>
            <p className="font-body text-xs md:text-sm text-secondary opacity-80">
              Lote promocional primeira turma. Valor regular:{' '}
              <span className="line-through">R$ 247</span>. Garantia de 7 dias.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
