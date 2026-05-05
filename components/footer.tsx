import Link from "next/link"
import Image from "next/image"

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center">
            <Image
              src="/images/logo.png"
              alt="Lar dos Sites"
              width={150}
              height={40}
              className="h-8 w-auto"
            />
          </div>

          <nav className="flex items-center gap-6">
            <Link
              href="#servicos"
              className="text-sm text-white/50 hover:text-accent transition-colors"
            >
              Serviços
            </Link>
            <Link
              href="#como-funciona"
              className="text-sm text-white/50 hover:text-accent transition-colors"
            >
              Como Funciona
            </Link>
            <Link
              href="#contato"
              className="text-sm text-white/50 hover:text-accent transition-colors"
            >
              Contato
            </Link>
          </nav>

          <p className="text-sm text-white/40">
            {currentYear} Lar dos Sites. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}
