const FOR_YOU = [
  'Você tem uma empresa, agência ou operação e quer colocar IA para trabalhar de verdade',
  'Você é um profissional solo e quer fazer o trabalho de 3 pessoas sem contratar ninguém',
  'Você tem equipe e quer montar um sistema de IA que o time inteiro consiga usar',
  'Você já tentou usar IA por conta própria e ficou com a sensação de que está subutilizando',
]

const NOT_FOR_YOU = [
  'Você quer um curso teórico sobre "o futuro da IA" sem aplicação prática',
  'Você espera resultados mágicos sem dedicar um mínimo de 4 horas de atenção',
  'Você já é desenvolvedor avançado de Claude Code e quer conteúdo de nível engenharia — essa imersão é implementação, não arquitetura profunda',
]

export default function Audience() {
  return (
    <section
      id="audience"
      className="max-w-6xl mx-auto px-4 sm:px-8 py-16 md:py-24 relative scroll-mt-24"
    >
      <div className="text-center mb-12 md:mb-16">
        <p className="font-label text-xs uppercase tracking-[0.4em] text-primary opacity-80 mb-4">
          Para quem é
        </p>
        <h2 className="font-headline text-3xl md:text-5xl font-bold leading-tight max-w-3xl mx-auto">
          <span className="text-on-surface">Você tem uma operação que roda no manual e </span>
          <span className="text-primary italic">quer mudar isso em uma tarde?</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
        <div className="bg-surface-container/60 backdrop-blur-sm border border-primary/30 rounded-2xl p-6 md:p-8 shadow-sm">
          <p className="font-label text-xs uppercase tracking-widest text-primary mb-5 font-bold">
            Isso é pra você se:
          </p>
          <ul className="space-y-4">
            {FOR_YOU.map((item) => (
              <li key={item} className="flex gap-3 items-start">
                <span className="material-symbols-outlined text-primary text-xl flex-shrink-0 mt-0.5">
                  check_circle
                </span>
                <p className="font-body text-sm md:text-base text-on-surface leading-relaxed">
                  {item}
                </p>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-surface-container/40 backdrop-blur-sm border border-outline-variant/30 rounded-2xl p-6 md:p-8 shadow-sm">
          <p className="font-label text-xs uppercase tracking-widest text-secondary mb-5 font-bold">
            Não é pra você se:
          </p>
          <ul className="space-y-4">
            {NOT_FOR_YOU.map((item) => (
              <li key={item} className="flex gap-3 items-start">
                <span className="material-symbols-outlined text-secondary text-xl flex-shrink-0 mt-0.5 opacity-60">
                  cancel
                </span>
                <p className="font-body text-sm md:text-base text-secondary leading-relaxed">
                  {item}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-12 flex justify-center">
        <a
          href="#checkout"
          className="inline-flex items-center gap-3 bg-primary hover:bg-on-primary-container text-white px-8 py-5 rounded-xl font-label text-base md:text-lg transition-all shadow-xl hover:scale-[1.02]"
        >
          Entrar na turma de 2 de maio
          <span className="material-symbols-outlined">arrow_forward</span>
        </a>
      </div>
    </section>
  )
}
