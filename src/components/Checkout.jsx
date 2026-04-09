import { useEffect, useState } from 'react'

const KIWIFY_URL = 'https://kiwify.com.br/'
// 2 de maio de 2026, 14h (horário de Brasília, UTC-3)
const TARGET = new Date('2026-05-02T14:00:00-03:00').getTime()

const INCLUDED = [
  '4 horas de imersão ao vivo (2 de maio, 14h)',
  'Implementação ao vivo nos 4 pilares do método',
  'Metodologia de diagnóstico de operação 99LabDev',
  'Acesso às estruturas e templates que usamos internamente',
  'Garantia incondicional de 7 dias',
]

function useCountdown(target) {
  const [diff, setDiff] = useState(() => Math.max(0, target - Date.now()))

  useEffect(() => {
    const id = setInterval(() => {
      setDiff(Math.max(0, target - Date.now()))
    }, 1000)
    return () => clearInterval(id)
  }, [target])

  const days = Math.floor(diff / (1000 * 60 * 60 * 24))
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24)
  const minutes = Math.floor((diff / (1000 * 60)) % 60)
  const seconds = Math.floor((diff / 1000) % 60)
  return { days, hours, minutes, seconds }
}

function TimeUnit({ value, label }) {
  return (
    <div className="flex flex-col items-center bg-surface-container-high/10 border border-primary-container/30 rounded-xl px-3 py-2 md:px-4 md:py-3 min-w-[56px] md:min-w-[70px]">
      <span className="font-headline text-2xl md:text-3xl font-bold text-primary-container leading-none">
        {String(value).padStart(2, '0')}
      </span>
      <span className="font-label text-[9px] md:text-[10px] uppercase tracking-widest text-inverse-on-surface/60 mt-1">
        {label}
      </span>
    </div>
  )
}

export default function Checkout() {
  const { days, hours, minutes, seconds } = useCountdown(TARGET)

  return (
    <section
      id="checkout"
      className="max-w-7xl mx-auto px-4 sm:px-8 py-12 md:py-20 relative scroll-mt-24"
    >
      <div className="bg-inverse-surface text-inverse-on-surface p-6 sm:p-10 md:p-14 rounded-2xl shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-primary"></div>
        <div className="absolute -top-32 -right-32 w-96 h-96 bg-primary/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="flex items-center gap-2 mb-10 relative z-10">
          <div className="w-3 h-3 rounded-full bg-error"></div>
          <div className="w-3 h-3 rounded-full bg-primary"></div>
          <div className="w-3 h-3 rounded-full bg-tertiary"></div>
          <span className="ml-4 font-label text-[10px] opacity-50 uppercase tracking-widest">
            Imersão Claude · 99LabDev
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-14 relative z-10">
          {/* Left column */}
          <div className="space-y-6">
            <p className="font-label text-xs uppercase tracking-[0.4em] text-primary-container">
              Sua operação com IA
            </p>
            <h2 className="font-headline text-3xl md:text-5xl font-bold leading-tight">
              O custo de não automatizar é{' '}
              <span className="italic text-primary-container">invisível e caro.</span>
            </h2>
            <div className="font-body text-base md:text-lg leading-relaxed text-surface-container-high/80 space-y-4">
              <p>
                Cada semana que sua operação roda no manual, você está pagando caro — em horas que
                não voltam.
              </p>
              <p>
                O valor dessa imersão é um investimento irrisório perto da entrega final, que
                você levaria semanas tentando resolver sozinho.
              </p>
            </div>
            <p className="font-headline text-xl md:text-2xl text-primary-container italic leading-snug pt-4 border-l-2 border-primary/40 pl-5">
              Se cada hora do seu trabalho valesse R$ 100 e você conseguisse economizar 5 horas por
              semana, seria R$ 2.000 por mês economizados em tempo recuperado.
            </p>
          </div>

          {/* Right column — Offer box */}
          <div className="bg-surface-container-high/5 border border-primary-container/30 rounded-2xl p-6 md:p-8 backdrop-blur-sm space-y-6">
            <div className="text-center">
              <p className="font-label text-[10px] uppercase tracking-widest text-primary-container mb-3">
                A imersão começa em
              </p>
              <div className="flex items-center justify-center gap-2 md:gap-3">
                <TimeUnit value={days} label="dias" />
                <TimeUnit value={hours} label="horas" />
                <TimeUnit value={minutes} label="min" />
                <TimeUnit value={seconds} label="seg" />
              </div>
            </div>

            <div className="border-t border-primary-container/20 pt-6">
              <p className="font-label text-[10px] uppercase tracking-widest opacity-60 mb-2">
                Investimento · Lote promocional
              </p>
              <div className="flex items-baseline gap-3">
                <span className="font-label text-xl opacity-40 line-through">R$ 497</span>
                <span className="font-headline text-5xl md:text-6xl font-bold text-primary-container">
                  R$ 47
                </span>
              </div>
              <span className="font-label text-[10px] uppercase tracking-widest opacity-50 block mt-2">
                Pagamento único · Cartão ou Pix
              </span>
            </div>

            <div className="border-t border-primary-container/20 pt-6">
              <p className="font-label text-xs uppercase tracking-widest text-primary-container mb-4 font-bold">
                O que está incluso
              </p>
              <ul className="font-body text-sm space-y-3">
                {INCLUDED.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-primary-container text-xl flex-shrink-0">
                      check_circle
                    </span>
                    <span className="text-surface-container-high/90">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-2 space-y-3">
              <a
                href={KIWIFY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-primary hover:bg-primary-container text-white w-full py-5 md:py-6 rounded-xl font-label text-base md:text-xl transition-all shadow-2xl hover:-translate-y-1 flex justify-center items-center gap-3 uppercase tracking-wider"
              >
                Entrar na turma de 2 de maio
                <span className="material-symbols-outlined">arrow_forward</span>
              </a>
              <p className="text-center font-label text-[10px] uppercase tracking-widest opacity-50">
                Apenas 100 vagas · Pagamento 100% seguro pela Kiwify
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
