"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const navLinks = [
    { href: "#servicos", label: "Serviços" },
    { href: "#como-funciona", label: "Como Funciona" },
    { href: "#contato", label: "Contato" },
  ]

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#081A2B] border-b border-white/10 shadow-lg shadow-black/20 overflow-visible">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-[80px] items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center shrink-0 -ml-4 relative h-[240px] min-w-[384px]">
            <Image
              src="/images/logo-header-new.png"
              alt="Lar dos Sites"
              width={960}
              height={240}
              className="h-[240px] w-auto object-contain drop-shadow-[0_6px_12px_rgba(0,0,0,0.5)] absolute left-0 top-1/2 -translate-y-1/2"
              priority
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-7">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-[15px] font-medium text-[#AFC2D4] hover:text-white transition-colors duration-200"
              >
                {link.label}
              </Link>
            ))}
            <Button
              asChild
              className="ml-6 bg-[#FFD700] hover:bg-[#E6C200] text-black font-semibold px-[18px] py-2.5 rounded-[9px] transition-all duration-200 shadow-md hover:shadow-lg"
            >
              <a
                href="https://wa.me/5541991832867?text=Olá%2C%20quero%20criar%20um%20site%20para%20meu%20negócio"
                target="_blank"
                rel="noopener noreferrer"
              >
                Criar meu site
              </a>
            </Button>
          </nav>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-3 md:hidden">
            <Button
              asChild
              size="sm"
              className="bg-[#FFD700] hover:bg-[#E6C200] text-black font-semibold px-4 py-2 rounded-lg shadow-md"
            >
              <a
                href="https://wa.me/5541991832867?text=Olá%2C%20quero%20criar%20um%20site%20para%20meu%20negócio"
                target="_blank"
                rel="noopener noreferrer"
              >
                Criar site
              </a>
            </Button>
            <button
              className="p-2 rounded-lg hover:bg-white/5 transition-colors"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMenuOpen ? (
                <X className="h-6 w-6 text-white" />
              ) : (
                <Menu className="h-6 w-6 text-white" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-[#081A2B] border-t border-white/10">
          <nav className="flex flex-col px-6 py-4 gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-[15px] font-medium text-[#AFC2D4] hover:text-white transition-colors py-3 px-3 rounded-lg hover:bg-white/5"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  )
}
