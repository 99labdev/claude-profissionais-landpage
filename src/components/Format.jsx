const INFO = [
  { icon: 'event', label: 'Quando', value: '2 de maio, sábado' },
  { icon: 'schedule', label: 'Horário', value: '14h às 18h (Brasília)' },
  { icon: 'videocam', label: 'Onde', value: 'Zoom ao vivo, com chat aberto' },
  { icon: 'group', label: 'Vagas', value: '100 vagas' },
  { icon: 'videocam_off', label: 'Gravação', value: 'Não ficará gravada' },
]

export default function Format() {
  return (
    <section
      id="format"
      className="max-w-6xl mx-auto px-4 sm:px-8 py-16 md:py-24 relative scroll-mt-24"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        <div>
          <p className="font-label text-xs uppercase tracking-[0.4em] text-primary opacity-80 mb-4">
            O formato
          </p>
          <h2 className="font-headline text-4xl md:text-5xl font-bold leading-tight text-on-surface">
            4 horas ao vivo.{' '}
            <span className="text-primary italic">Tudo construído na sua frente.</span>
          </h2>

          <div className="mt-8 space-y-5 font-body text-base md:text-lg text-secondary leading-relaxed">
            <p>Não é palestra. Não é curso gravado. Não é PDF com prints.</p>
            <p>
              É uma sessão ao vivo pelo Zoom onde eu vou montar, na sua frente, uma operação de IA
              usando Claude Code. Você acompanha, replica, pergunta. No final, sai com os mesmos
              sistemas que rodam dentro da{' '}
              <span className="text-on-surface font-bold">99LabDev</span>.
            </p>
          </div>

          <div className="mt-10">
            <a
              href="#checkout"
              className="inline-flex items-center gap-3 bg-primary hover:bg-on-primary-container text-white px-7 py-4 rounded-xl font-label text-sm md:text-base uppercase tracking-wider transition-all shadow-xl hover:scale-[1.02]"
            >
              Quero aplicar esse método
              <span className="material-symbols-outlined">arrow_forward</span>
            </a>
          </div>
        </div>

        {/* Terminal mockup */}
        <div className="bg-inverse-surface rounded-2xl shadow-2xl border border-outline-variant/20 overflow-hidden">
          <div className="flex items-center gap-2 px-4 py-3 border-b border-surface-variant/10 bg-surface-container-highest/5">
            <div className="w-3 h-3 rounded-full bg-error"></div>
            <div className="w-3 h-3 rounded-full bg-primary"></div>
            <div className="w-3 h-3 rounded-full bg-tertiary"></div>
            <span className="ml-3 font-label text-[10px] uppercase tracking-widest text-inverse-on-surface/50">
              claude-code — operação 99labdev
            </span>
          </div>
          <div className="p-5 md:p-6 font-body text-xs md:text-sm leading-relaxed text-inverse-on-surface/90 space-y-2">
            <p>
              <span className="text-primary-container">user@99lab:~$</span>{' '}
              <span className="opacity-70">claude skill run diagnose</span>
            </p>
            <p className="opacity-60">{'>'} mapeando operação...</p>
            <p className="opacity-60">{'>'} identificando 3 pontos de impacto imediato</p>
            <p>
              <span className="text-primary-container">✓</span> diagnóstico concluído
            </p>
            <p className="pt-3">
              <span className="text-primary-container">user@99lab:~$</span>{' '}
              <span className="opacity-70">claude skill orchestrate pipeline</span>
            </p>
            <p className="opacity-60">{'>'} conectando skills...</p>
            <p>
              <span className="text-primary-container">✓</span> fluxo em produção
            </p>
            <p className="pt-3">
              <span className="text-primary-container">user@99lab:~$</span>{' '}
              <span className="animate-pulse">▌</span>
            </p>
          </div>
        </div>
      </div>

      {/* Practical info cards */}
      <ul className="mt-14 grid grid-cols-2 md:grid-cols-5 gap-3 md:gap-4">
        {INFO.map((item) => (
          <li
            key={item.label}
            className="bg-surface-container/60 backdrop-blur-sm border border-outline-variant/20 rounded-2xl p-4 md:p-5 text-center"
          >
            <span className="material-symbols-outlined text-primary text-2xl mb-2">
              {item.icon}
            </span>
            <p className="font-label text-[10px] uppercase tracking-widest text-secondary mb-1">
              {item.label}
            </p>
            <p className="font-label text-xs md:text-sm font-bold text-on-surface leading-tight">
              {item.value}
            </p>
          </li>
        ))}
      </ul>
    </section>
  )
}
