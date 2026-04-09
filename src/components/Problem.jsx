export default function Problem() {
  return (
    <section
      id="problem"
      className="relative w-full bg-inverse-surface text-inverse-on-surface py-16 md:py-28 scroll-mt-24"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-8">
        <p className="font-label text-xs uppercase tracking-[0.4em] text-primary-container mb-5">
          O problema
        </p>

        <h2 className="font-headline text-3xl sm:text-4xl md:text-5xl font-bold leading-tight">
          Você cansou de ouvir que a IA vai mudar tudo.{' '}
          <span className="italic text-primary-container">Mas na prática, mudou o quê?</span>
        </h2>

        <div className="mt-10 space-y-6 font-body text-base md:text-lg leading-relaxed text-surface-container-high/90 border-l-2 border-primary/40 pl-6">
          <p>
            <span className="text-primary-container font-mono text-sm mr-2">{'>'}</span>
            Você já baixou o Claude, testou alguns comandos, implementou algumas tarefas de forma
            genérica, fechou a aba e voltou a fazer metade das demandas na mão.
          </p>
          <p>
            <span className="text-primary-container font-mono text-sm mr-2">{'>'}</span>
            Ou talvez tenha ido mais longe. Assistiu vídeos, leu threads, comprou um curso básico
            e, mesmo assim, não sentiu uma grande mudança na rotina de trabalho.
          </p>
          <p>
            <span className="text-primary-container font-mono text-sm mr-2">{'>'}</span>
            O problema não é a IA em si, mas a forma de plugar ela de verdade dentro da sua
            operação de trabalho.
          </p>
        </div>

        <p className="mt-12 font-headline text-2xl md:text-3xl leading-snug text-primary-container italic">
          A maioria das pessoas usa IA como Google para gerar texto bonito. Nessa imersão, você vai
          aprender a usá-la para montar uma equipe.
        </p>

        <div className="mt-10">
          <a
            href="#checkout"
            className="inline-flex items-center gap-3 border-2 border-primary-container text-primary-container hover:bg-primary-container hover:text-inverse-surface px-7 py-4 rounded-xl font-label text-sm md:text-base uppercase tracking-wider transition-all"
          >
            Quero aprender a usar IA de verdade
            <span className="material-symbols-outlined">arrow_forward</span>
          </a>
        </div>
      </div>
    </section>
  )
}
