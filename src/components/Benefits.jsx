const ITEMS = [
  {
    icon: 'bolt',
    title: 'Configure o Claude em 3 minutos',
    desc: 'Saia usando hoje, mesmo que nunca tenha ouvido falar dessa IA antes. Passo a passo direto, sem rodeios.',
  },
  {
    icon: 'psychology',
    title: 'Framework C.L.A.R.O.',
    desc: 'O método simples para montar prompts profissionais que geram o resultado certo na primeira tentativa.',
  },
  {
    icon: 'mail',
    title: 'Templates de comunicação',
    desc: 'E-mails, respostas a clientes, follow-ups e propostas. Copie, cole, personalize e envie em 30 segundos.',
  },
  {
    icon: 'description',
    title: 'Relatórios, pareceres e documentos',
    desc: 'Faça o Claude gerar documentos profissionais que parecem que você escreveu com calma — feitos em 2 minutos.',
  },
  {
    icon: 'event_note',
    title: 'Planejamento e estratégia',
    desc: 'Use o Claude para pensar junto com você, montar planos de ação e organizar suas ideias.',
  },
  {
    icon: 'work',
    title: 'Seções específicas por profissão',
    desc: 'Advogados, médicos, nutricionistas, contadores e marketeiros. Prompts feitos para o SEU dia a dia.',
  },
  {
    icon: 'schedule',
    title: 'Método "15 minutos de manhã"',
    desc: 'A rotina simples para delegar as tarefas repetitivas ao Claude logo cedo e liberar o resto do dia.',
  },
  {
    icon: 'library_books',
    title: 'Bônus: 50 prompts prontos',
    desc: 'Uma biblioteca de prompts testados, organizados por categoria. Nunca mais olhe para a tela sem saber o que digitar.',
  },
]

export default function Benefits() {
  return (
    <section
      id="benefits"
      className="max-w-6xl mx-auto px-4 sm:px-8 py-12 md:py-20 relative scroll-mt-24"
    >
      <div className="text-center mb-10 md:mb-14">
        <p className="font-label text-xs uppercase tracking-widest text-primary opacity-70 mb-3">
          O que você leva
        </p>
        <h2 className="font-headline text-4xl md:text-6xl font-bold leading-none">
          <span className="text-on-surface">Tudo que você precisa </span>
          <span className="text-primary italic">dentro do ebook</span>
        </h2>
        <p className="mt-6 font-body text-sm md:text-base text-secondary max-w-2xl mx-auto leading-relaxed">
          Um guia prático de 35-50 páginas, denso em conteúdo útil — sem jargão técnico, sem
          enrolação. Abra, copie o template, cole no Claude e veja funcionando.
        </p>
      </div>

      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {ITEMS.map((item) => (
          <li
            key={item.title}
            className="bg-surface-container/60 backdrop-blur-sm border border-outline-variant/20 rounded-2xl p-5 md:p-6 shadow-sm hover:shadow-xl hover:border-primary/40 transition-all duration-300"
          >
            <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4">
              <span className="material-symbols-outlined text-xl">{item.icon}</span>
            </div>
            <h3 className="font-label text-sm md:text-base font-bold uppercase tracking-wide text-on-surface mb-2">
              {item.title}
            </h3>
            <p className="font-body text-xs md:text-sm text-secondary leading-relaxed">
              {item.desc}
            </p>
          </li>
        ))}
      </ul>
    </section>
  )
}
