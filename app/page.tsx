import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { Servicos } from "@/components/servicos"
import { ConsertoCelular } from "@/components/conserto-celular"
import { ComoFunciona } from "@/components/como-funciona"
import { Contato } from "@/components/contato"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <div className="relative min-h-screen bg-[#001528]">
      <div className="relative z-10">
        <Header />
        <main>
          <Hero />
          <Servicos />
          <ConsertoCelular />
          <ComoFunciona />
          <Contato />
        </main>
        <Footer />
      </div>
    </div>
  )
}
