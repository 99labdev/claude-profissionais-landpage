import hudson from '../assets/hudson.jpg'

const BADGES = [
  '15+ anos de engenharia',
  'CEO 99LabDev',
  '30+ vídeos sobre Claude',
  'IA aplicada a operações reais',
]

export default function Author() {
  return (
    <section
      id="author"
      className="max-w-6xl mx-auto px-4 sm:px-8 py-16 md:py-24 relative scroll-mt-24"
    >
      <div className="text-center mb-12 md:mb-16">
        <p className="font-label text-xs uppercase tracking-[0.4em] text-primary opacity-80 mb-3">
          Quem lidera
        </p>
        <h2 className="font-headline text-4xl md:text-6xl font-bold leading-none">
          <span className="text-on-surface">Hudson </span>
          <span className="text-primary italic">Brendon</span>
        </h2>
        <p className="mt-3 font-label text-sm md:text-base uppercase tracking-widest text-primary">
          Engenheiro de Software · CEO 99LabDev · @99hud
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-[auto_1fr] gap-8 md:gap-12 items-start bg-surface-container/60 backdrop-blur-sm border border-outline-variant/20 rounded-2xl p-6 md:p-10 shadow-xl">
        <div className="relative mx-auto md:mx-0">
          <div className="absolute inset-0 bg-primary/20 rounded-2xl rotate-3"></div>
          <div className="relative w-56 h-72 md:w-64 md:h-80 overflow-hidden rounded-2xl border border-outline-variant/30 shadow-2xl">
            <img
              alt="Hudson Brendon no setup com os monitores"
              className="w-full h-full object-cover"
              src={hudson}
            />
          </div>
        </div>

        <div className="space-y-5 text-left">
          <p className="font-body text-base md:text-lg text-secondary leading-relaxed">
            Eu passei{' '}
            <span className="text-on-surface font-bold">15 anos construindo softwares</span> para
            empresas como <span className="text-on-surface font-bold">Magazine Luiza</span>,{' '}
            <span className="text-on-surface font-bold">Facily</span> e fintechs. O tipo de
            trabalho onde você monta sistemas que processam milhões de transações e precisa que
            tudo funcione sem supervisão.
          </p>

          <p className="font-body text-base md:text-lg text-secondary leading-relaxed">
            Quando o Claude Code surgiu em maio de 2025, eu vi a mesma lógica se aplicar a
            qualquer operação. Não importa se você é empresário, médico, advogado, dentista,
            contador, infoprodutor, escritório ou agência de marketing. Os princípios são os
            mesmos:{' '}
            <span className="text-on-surface font-bold">
              diagnosticar o gargalo, montar a automação, orquestrar o fluxo, multiplicar o
              resultado.
            </span>
          </p>

          <p className="font-body text-base md:text-lg text-secondary leading-relaxed">
            Nos últimos meses, publiquei{' '}
            <span className="text-on-surface font-bold">mais de 30 vídeos</span> mostrando como
            usar o Claude na prática. Configuração, truques, integrações com Google, LinkedIn,
            Instagram, geração de texto, criação de sites. Tudo que eu aprendo, eu testo antes e
            compartilho com vocês.
          </p>

          <p className="font-headline text-xl md:text-2xl text-on-surface italic leading-snug">
            A imersão é a versão amplificada de tudo isso. 4 horas para construir junto o que eu
            levei meses para refinar.
          </p>

          <a
            href="https://www.instagram.com/99hud/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-label text-sm text-secondary hover:text-primary transition-colors"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-4 h-4"
              aria-hidden="true"
            >
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
            </svg>
            Parte do que o Hudson já ensinou de graça no @99hud
          </a>

          <div className="flex flex-wrap gap-2 pt-2">
            {BADGES.map((tag) => (
              <span
                key={tag}
                className="font-label text-[10px] md:text-xs uppercase tracking-wider px-3 py-1.5 rounded-full bg-primary/10 text-primary border border-primary/20"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="pt-4">
            <a
              href="#checkout"
              className="inline-flex items-center gap-3 bg-primary hover:bg-on-primary-container text-white px-7 py-4 rounded-xl font-label text-sm md:text-base uppercase tracking-wider transition-all shadow-xl hover:scale-[1.02]"
            >
              Quero minha vaga
              <span className="material-symbols-outlined">arrow_forward</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
