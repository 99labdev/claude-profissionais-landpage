import logo from '../assets/99labdev.png'

export default function Footer() {
  return (
    <footer className="bg-inverse-surface text-inverse-on-surface w-full py-10 md:py-12 px-4">
      <div className="max-w-6xl mx-auto flex flex-col items-center gap-6">
        <img
          alt="99labdev — Tecnologia e IA"
          className="h-10 md:h-12 w-auto object-contain opacity-90"
          src={logo}
        />

        <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 font-label text-xs uppercase tracking-widest opacity-70">
          <li>
            <a href="#" className="hover:text-primary-container transition-colors">
              Termos
            </a>
          </li>
          <li aria-hidden="true">·</li>
          <li>
            <a href="#" className="hover:text-primary-container transition-colors">
              Privacidade
            </a>
          </li>
          <li aria-hidden="true">·</li>
          <li>
            <a
              href="https://www.instagram.com/99hud/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary-container transition-colors"
            >
              @99hud
            </a>
          </li>
        </ul>

        <p className="font-label text-[10px] md:text-xs uppercase tracking-[0.2em] opacity-50 text-center">
          Desenvolvido por 99LabDev · Tecnologia e IA © 2026 · Todos os direitos reservados
        </p>
      </div>
    </footer>
  )
}
