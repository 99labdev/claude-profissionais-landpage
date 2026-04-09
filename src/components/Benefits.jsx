const STEPS = [
  {
    num: '01',
    icon: 'search',
    title: 'Diagnosticar',
    desc: 'Onde seu tempo vai embora? Quais tarefas se repetem todo dia? Antes de configurar qualquer coisa, vamos mapear sua operação e identificar 3 pontos principais onde a IA vai atuar com impacto imediato.',
    outcome: 'mapa de diagnóstico da sua operação.',
    bg: 'bg-primary/10 border-primary/20',
    accent: 'text-primary',
  },
  {
    num: '02',
    icon: 'build',
    title: 'Montar',
    desc: 'Aqui a gente coloca a mão na massa. Irei configurar ao vivo a estrutura de Claude Code, Skills e automações. Você replica no seu ambiente enquanto acompanha.',
    outcome: 'Claude Code configurado + Skills personalizados.',
    bg: 'bg-primary/20 border-primary/30',
    accent: 'text-primary',
  },
  {
    num: '03',
    icon: 'hub',
    title: 'Orquestrar',
    desc: 'Skills soltos não resolvem. Nessa etapa, conectamos tudo: um fluxo completo onde as peças conversam entre si (entrada de dados, processamento, saída formatada). Nada de remendos, nem gambiarras.',
    outcome: 'Fluxos automatizados completos em produção.',
    bg: 'bg-primary/30 border-primary/40',
    accent: 'text-on-primary-container',
  },
  {
    num: '04',
    icon: 'trending_up',
    title: 'Multiplicar',
    desc: 'Agora que funciona, como escalar? Você aprende a replicar o método para resolver outros gargalos, treinar sua equipe e transformar o que construímos em serviço para seus clientes.',
    outcome: 'Um método replicável para qualquer novo projeto.',
    bg: 'bg-primary/40 border-primary/50',
    accent: 'text-on-primary-container',
  },
]

export default function Benefits() {
  return (
    <section
      id="benefits"
      className="max-w-7xl mx-auto px-4 sm:px-8 py-16 md:py-24 relative scroll-mt-24"
    >
      <div className="text-center mb-12 md:mb-16">
        <span className="inline-block bg-primary text-white font-label text-[10px] md:text-xs uppercase tracking-[0.3em] px-4 py-2 rounded-full border-2 border-on-primary-container mb-6">
          Método 99LabDev
        </span>
        <h2 className="font-headline text-4xl md:text-6xl font-bold leading-none">
          <span className="text-on-surface">Tudo que você vai aprender </span>
          <span className="text-primary italic">em 4 horas</span>
        </h2>
        <p className="mt-6 font-body text-base md:text-lg text-secondary max-w-2xl mx-auto leading-relaxed">
          Cada etapa é construída em cima da anterior. Você participa, sai com direção, pronto
          para aplicar no seu negócio e obter resultados práticos.
        </p>
      </div>

      {/* Pipeline diagram */}
      <ol className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {STEPS.map((step, idx) => (
          <li
            key={step.num}
            className={`relative rounded-2xl border ${step.bg} p-6 flex flex-col backdrop-blur-sm`}
          >
            {idx < STEPS.length - 1 && (
              <span className="hidden lg:flex absolute top-1/2 -right-4 -translate-y-1/2 w-8 h-8 items-center justify-center bg-background rounded-full border border-outline-variant/30 z-10">
                <span className="material-symbols-outlined text-primary text-lg">
                  arrow_forward
                </span>
              </span>
            )}

            <div className="flex items-center justify-between mb-4">
              <span className={`font-headline text-4xl font-bold ${step.accent}`}>{step.num}</span>
              <span className={`material-symbols-outlined text-3xl ${step.accent}`}>
                {step.icon}
              </span>
            </div>

            <h3 className="font-headline text-2xl font-bold text-on-surface mb-3">
              {step.title}
            </h3>
            <p className="font-body text-sm text-secondary leading-relaxed mb-5 flex-1">
              {step.desc}
            </p>
            <div className="pt-4 border-t border-outline-variant/30">
              <p className="font-label text-[10px] uppercase tracking-widest text-primary mb-1">
                Você sai com
              </p>
              <p className="font-body text-sm font-bold text-on-surface leading-snug">
                {step.outcome}
              </p>
            </div>
          </li>
        ))}
      </ol>

      <p className="text-center mt-10 font-body text-xs md:text-sm text-secondary italic">
        O mesmo framework que usamos nos projetos da 99LabDev.
      </p>

      <div className="mt-10 flex justify-center">
        <a
          href="#checkout"
          className="inline-flex items-center gap-3 bg-primary hover:bg-on-primary-container text-white px-8 py-5 rounded-xl font-label text-base md:text-lg transition-all shadow-xl hover:scale-[1.02]"
        >
          Quero sair da imersão com tudo isso rodando
          <span className="material-symbols-outlined">arrow_forward</span>
        </a>
      </div>
    </section>
  )
}
