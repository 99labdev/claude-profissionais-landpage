const CARDS = [
  {
    icon: 'terminal',
    title: 'Claude Code configurado e funcionando',
    desc: 'Pronto para receber comandos, com contexto do seu negócio. Não é demo, é a sua instalação real.',
  },
  {
    icon: 'auto_awesome',
    title: '3+ Skills personalizados',
    desc: 'Automações específicas para as tarefas que mais consomem seu tempo. Criados e testados ao vivo.',
  },
  {
    icon: 'account_tree',
    title: '1 fluxo completo de operação',
    desc: 'Da entrada do dado até a saída formatada. Um pipeline inteiro rodando sem você precisar tocar.',
  },
  {
    icon: 'analytics',
    title: 'Metodologia de diagnóstico 99LabDev',
    desc: 'O mesmo framework que usamos internamente para identificar onde a IA pode gerar resultado real.',
  },
]

export default function Results() {
  return (
    <section
      id="results"
      className="relative w-full bg-inverse-surface text-inverse-on-surface py-16 md:py-24 scroll-mt-24"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-8">
        <div className="text-center mb-12 md:mb-16">
          <p className="font-label text-xs uppercase tracking-[0.4em] text-primary-container mb-4">
            Resultado concreto
          </p>
          <h2 className="font-headline text-3xl sm:text-4xl md:text-5xl font-bold leading-tight">
            Isso é o que vai estar rodando na sua máquina{' '}
            <span className="italic text-primary-container">quando a imersão acabar</span>
          </h2>
        </div>

        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-5 md:gap-6">
          {CARDS.map((card) => (
            <li
              key={card.title}
              className="group relative rounded-2xl p-6 md:p-8 border border-primary-container/30 bg-surface-container-high/5 backdrop-blur-sm hover:border-primary-container/70 transition-all"
              style={{ boxShadow: '0 0 40px -20px rgba(210,125,95,0.35)' }}
            >
              <div className="w-12 h-12 rounded-xl bg-primary/20 text-primary-container flex items-center justify-center mb-5 border border-primary-container/30">
                <span className="material-symbols-outlined text-2xl">{card.icon}</span>
              </div>
              <h3 className="font-headline text-xl md:text-2xl font-bold text-inverse-on-surface mb-3 leading-tight">
                {card.title}
              </h3>
              <p className="font-body text-sm md:text-base text-surface-container-high/80 leading-relaxed">
                {card.desc}
              </p>
            </li>
          ))}
        </ul>

        <div className="mt-12 flex justify-center">
          <a
            href="#checkout"
            className="inline-flex items-center gap-3 bg-primary hover:bg-primary-container text-white px-8 py-5 rounded-xl font-label text-base md:text-lg transition-all shadow-2xl hover:scale-[1.02]"
          >
            Participar da imersão com o Hudson
            <span className="material-symbols-outlined">arrow_forward</span>
          </a>
        </div>
      </div>
    </section>
  )
}
