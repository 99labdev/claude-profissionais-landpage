import { useState } from 'react'

const FAQS = [
  {
    q: 'Preciso saber programar para usar o Claude?',
    a: 'Não. Zero. O guia foi feito especificamente para quem não é técnico. Se você sabe usar WhatsApp, sabe usar o Claude.',
  },
  {
    q: 'O Claude é pago?',
    a: 'O Claude tem uma versão gratuita que já dá conta de muita coisa. Se quiser a versão completa (Pro), custa US$20/mês. No ebook explicamos como extrair o máximo de cada plano.',
  },
  {
    q: 'Isso funciona para a minha profissão?',
    a: 'Se você é profissional liberal que escreve e-mails, monta documentos, faz planejamentos ou cria conteúdo, sim. O ebook tem seções específicas para advogados, médicos, nutricionistas, contadores e profissionais de marketing — e os frameworks se adaptam a qualquer profissão.',
  },
  {
    q: 'Qual a diferença entre o Claude e o ChatGPT?',
    a: 'O Claude é reconhecido por gerar textos mais naturais, raciocinar melhor em tarefas complexas e seguir instruções com mais precisão. No guia, explicamos as diferenças e por que o Claude é superior para trabalho profissional.',
  },
  {
    q: 'Já tentei usar IA e não funcionou. Por que seria diferente?',
    a: 'Provavelmente você tentou sem uma metodologia de prompts. É como usar o Google digitando uma palavra só — funciona, mas mal. O framework C.L.A.R.O. do guia muda completamente os resultados que você obtém.',
  },
  {
    q: 'Recebo o material na hora?',
    a: 'Sim. Após o pagamento, o acesso é imediato. Em 10 minutos você já pode estar aplicando o primeiro template e vendo um resultado real.',
  },
  {
    q: 'Tem garantia?',
    a: '7 dias de garantia incondicional. Compre, leia o guia, aplique os templates. Se não sentir que o material se pagou em tempo economizado, basta pedir reembolso. Devolvemos 100% do valor, sem perguntas e sem burocracia.',
  },
]

export default function Faq() {
  const [open, setOpen] = useState(0)

  return (
    <section
      id="faq"
      className="max-w-4xl mx-auto px-4 sm:px-8 py-12 md:py-20 relative scroll-mt-24"
    >
      <div className="text-center mb-10 md:mb-14">
        <p className="font-label text-xs uppercase tracking-widest text-primary opacity-70 mb-3">
          FAQ
        </p>
        <h2 className="font-headline text-4xl md:text-6xl font-bold leading-none">
          <span className="text-on-surface">Perguntas </span>
          <span className="text-primary italic">frequentes</span>
        </h2>
      </div>

      <ul className="space-y-3">
        {FAQS.map((item, i) => {
          const isOpen = open === i
          return (
            <li
              key={item.q}
              className={`bg-surface-container/60 backdrop-blur-sm border rounded-2xl overflow-hidden transition-all duration-300 ${
                isOpen
                  ? 'border-primary/40 shadow-xl'
                  : 'border-outline-variant/20 hover:border-outline-variant/40'
              }`}
            >
              <button
                type="button"
                onClick={() => setOpen(isOpen ? -1 : i)}
                className="w-full flex items-center justify-between gap-4 px-5 md:px-7 py-5 md:py-6 text-left"
                aria-expanded={isOpen}
              >
                <span className="font-label text-sm md:text-base font-bold uppercase tracking-wide text-on-surface">
                  {item.q}
                </span>
                <span
                  className={`material-symbols-outlined text-primary text-2xl transition-transform duration-300 ${
                    isOpen ? 'rotate-45' : ''
                  }`}
                >
                  add
                </span>
              </button>
              <div
                className={`grid transition-all duration-300 ease-out ${
                  isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                }`}
              >
                <div className="overflow-hidden">
                  <p className="px-5 md:px-7 pb-6 font-label text-sm text-secondary leading-relaxed">
                    {item.a}
                  </p>
                </div>
              </div>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
