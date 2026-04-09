const KIWIFY_URL = 'https://kiwify.com.br/'

export default function Checkout() {
  return (
    <section
      id="checkout"
      className="max-w-7xl mx-auto px-4 sm:px-8 py-8 md:py-12 relative scroll-mt-24"
    >
      <div className="bg-inverse-surface text-surface-container-lowest p-6 sm:p-8 md:p-12 rounded-xl shadow-2xl relative overflow-hidden group">
        <div className="absolute top-0 left-0 w-full h-1 bg-primary/30"></div>
        <div className="flex items-center gap-2 mb-8">
          <div className="w-3 h-3 rounded-full bg-error"></div>
          <div className="w-3 h-3 rounded-full bg-primary"></div>
          <div className="w-3 h-3 rounded-full bg-tertiary"></div>
          <span className="ml-4 font-label text-xs opacity-50 uppercase tracking-tighter">
            Claude para Profissionais · Ebook
          </span>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
          {/* Content Column */}
          <div className="space-y-4">
            <p className="font-label text-lg md:text-xl text-primary font-bold tracking-tight">
              Pare de fazer manualmente o que a IA faz em 30 segundos
            </p>
            <div className="font-label text-sm leading-relaxed opacity-80 space-y-4">
              <p>
                <span className="text-primary-container font-bold">user@claude:~$</span> Se você é
                médico, advogado, nutricionista, contador ou profissional de marketing, provavelmente
                gasta horas todos os dias respondendo e-mails, montando relatórios e escrevendo
                documentos que uma IA bem instruída faz em segundos.
              </p>
              <p>
                Você já tentou o ChatGPT. Digitou algo, veio uma resposta genérica. Desistiu e voltou
                a fazer manualmente. <span className="text-primary-container font-bold">O problema não é a IA — é a IA que você usou.</span>
              </p>
              <div className="space-y-2">
                <p className="text-primary font-bold uppercase tracking-wider">[O que esse ebook resolve]</p>
                <p>
                  <span className="text-primary-container font-bold">01 Configurar</span> — Claude funcionando em 3 minutos, mesmo que você nunca tenha usado.<br />
                  <span className="text-primary-container font-bold">02 Instruir</span> — o framework C.L.A.R.O. para pedir e receber exatamente o que precisa.<br />
                  <span className="text-primary-container font-bold">03 Aplicar</span> — templates prontos para e-mails, documentos e planejamentos.<br />
                  <span className="text-primary-container font-bold">04 Automatizar</span> — o método de 15 minutos para delegar as tarefas repetitivas logo cedo.
                </p>
              </div>
              <div className="space-y-2">
                <p className="text-primary font-bold uppercase tracking-wider">[Para quem é esse ebook]</p>
                <p>
                  Profissionais liberais que escrevem e-mails, montam documentos, fazem
                  planejamentos ou criam conteúdo. Não é necessário saber programar, nem ter
                  experiência prévia com IA. Se você sabe usar WhatsApp, sabe usar o Claude.
                </p>
              </div>
              <div className="space-y-2">
                <p className="text-primary font-bold uppercase tracking-wider">[Primeiro resultado em 10 minutos]</p>
                <p>
                  Abra o guia, copie o primeiro template, cole no Claude. Você vai ter um e-mail
                  profissional, um relatório ou um planejamento pronto antes mesmo de terminar o
                  café.
                </p>
              </div>
            </div>
          </div>
          {/* Purchase Column */}
          <div className="flex flex-col justify-center lg:border-l lg:border-surface-variant/10 lg:pl-12 space-y-8 pt-8 lg:pt-0 border-t lg:border-t-0 border-surface-variant/10">
            <div className="space-y-2">
              <span className="font-label text-xs uppercase opacity-50 block">Investimento</span>
              <div className="flex items-baseline gap-3">
                <span className="font-label text-xl opacity-40 line-through">R$ 197</span>
                <span className="font-headline text-5xl md:text-6xl font-bold text-primary">R$ 47</span>
              </div>
              <span className="font-label text-[10px] uppercase tracking-widest opacity-50 block">
                Pagamento único · Pix · Cartão em até 5x
              </span>
            </div>
            <div className="space-y-4">
              <p className="text-primary font-bold uppercase tracking-wider text-xs">
                O que está incluído:
              </p>
              <ul className="font-label text-sm space-y-3 uppercase tracking-wide">
                <li className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-primary text-lg">check_circle</span>
                  Ebook completo em PDF (35-50 páginas)
                </li>
                <li className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-primary text-lg">check_circle</span>
                  Framework C.L.A.R.O. para prompts
                </li>
                <li className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-primary text-lg">check_circle</span>
                  Templates prontos por profissão
                </li>
                <li className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-primary text-lg">check_circle</span>
                  Bônus: Banco de 50 prompts profissionais
                </li>
                <li className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-primary text-lg">check_circle</span>
                  Bônus: Guia de atualizações e novos prompts
                </li>
                <li className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-primary text-lg">check_circle</span>
                  Acesso imediato após a compra
                </li>
                <li className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-primary text-lg">check_circle</span>
                  Garantia incondicional de 7 dias
                </li>
              </ul>
            </div>
            <div className="pt-6">
              <a
                href={KIWIFY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-primary hover:bg-on-primary-container text-white w-full py-5 md:py-6 rounded-xl font-label text-lg md:text-xl transition-all shadow-xl hover:-translate-y-1 flex justify-center items-center gap-3"
              >
                Quero meu ebook agora <span className="material-symbols-outlined">arrow_forward</span>
              </a>
              <p className="mt-4 text-center font-label text-[10px] uppercase tracking-widest opacity-40">
                Pagamento 100% seguro · Processado pela Kiwify
              </p>
            </div>
          </div>
        </div>
        <div className="mt-12 pt-4 border-t border-surface-variant/10">
          <p className="font-label text-xs text-outline-variant italic text-right">
            Toda semana sem usar IA no seu trabalho é tempo que você não recupera.
          </p>
        </div>
      </div>
    </section>
  )
}
