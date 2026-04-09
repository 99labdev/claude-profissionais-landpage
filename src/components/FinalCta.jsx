export default function FinalCta() {
  return (
    <section
      id="final-cta"
      className="relative w-full bg-primary text-white py-20 md:py-32 scroll-mt-24"
    >
      <div className="max-w-3xl mx-auto px-4 sm:px-8 text-center space-y-8">
        <h2 className="font-headline text-4xl sm:text-5xl md:text-6xl font-bold leading-tight">
          Sua operação vai mudar em uma tarde.
        </h2>

        <div className="font-body text-base md:text-lg text-white/90 space-y-1">
          <p>2 de maio, às 14h — 4 horas ao vivo</p>
          <p className="font-bold">R$ 47 · Apenas 100 vagas</p>
        </div>

        <div className="pt-4 flex justify-center">
          <a
            href="#checkout"
            className="inline-flex items-center gap-3 bg-white hover:bg-surface-container-low text-primary px-10 py-6 rounded-xl font-label text-base md:text-xl uppercase tracking-wider transition-all shadow-2xl hover:scale-[1.03]"
          >
            Garantir minha vaga agora
            <span className="material-symbols-outlined">arrow_forward</span>
          </a>
        </div>
      </div>
    </section>
  )
}
