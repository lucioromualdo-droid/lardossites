import { Button } from "@/components/ui/button"
import { MessageCircle } from "lucide-react"
import Image from "next/image"

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20">
      {/* Background Image with reduced opacity */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-background.png"
          alt=""
          fill
          className="object-cover object-center opacity-40"
          priority
        />
        {/* Multi-layer gradient overlay for depth and readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#081A2B] via-[#081A2B]/90 to-[#081A2B]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#081A2B]/80 via-transparent to-[#081A2B]/80" />
      </div>

      {/* Subtle glow effects */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-blue-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="mx-auto max-w-[800px] px-6 sm:px-8 py-24 relative z-10">
        <div className="text-center">
          {/* New Service Highlight Badge */}
          <div className="inline-block mb-4">
            <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium px-3 py-1.5 bg-[#0d2a42] border border-accent/30 rounded-full text-accent/90 shadow-[0_0_15px_rgba(255,215,0,0.1)]">
              <span className="w-1.5 h-1.5 bg-accent rounded-full animate-pulse" />
              Novo serviço: Conserto de celular sem sair de casa
            </span>
          </div>

          {/* Eyebrow with subtle background */}
          <div className="inline-block mb-6">
            <p className="text-sm sm:text-base text-accent font-semibold tracking-widest uppercase px-4 py-2 bg-accent/10 rounded-full border border-accent/20">
              Soluções digitais para empresas que querem crescer
            </p>
          </div>
          
          {/* Headline with yellow highlights */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-8 leading-[1.1] tracking-tight">
            Seu Site Precisa{" "}
            <span className="text-accent drop-shadow-[0_0_30px_rgba(255,215,0,0.4)]">
              Gerar Clientes
            </span>{" "}
            Todos os Dias
            <br className="hidden sm:block" />
            <span className="text-white/90"> — Nós Criamos</span>
          </h1>
          
          {/* Subheadline with better readability */}
          <p className="text-lg sm:text-xl text-white/70 mb-12 max-w-[600px] mx-auto leading-relaxed">
            Desenvolvemos sites <span className="text-white font-medium">modernos</span>, <span className="text-white font-medium">rápidos</span> e <span className="text-white font-medium">otimizados</span> para atrair clientes e posicionar sua empresa no Google.
          </p>
          
          {/* Enhanced CTA Buttons */}
          <div className="flex flex-col items-center gap-6">
            {/* Button Group */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 w-full sm:w-auto">
              {/* Primary CTA */}
              <Button
                asChild
                size="lg"
                className="bg-accent hover:bg-[#e6c200] text-black font-bold text-lg sm:text-xl px-10 py-6 h-auto rounded-xl shadow-[0_8px_30px_rgba(255,215,0,0.35)] hover:shadow-[0_12px_40px_rgba(255,215,0,0.5)] hover:scale-105 transition-all duration-300 w-full sm:w-auto group"
              >
                <a
                  href="https://wa.me/5541991832867?text=Olá%2C%20quero%20criar%20um%20site%20para%20meu%20negócio"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-3"
                >
                  <MessageCircle className="h-6 w-6 group-hover:animate-pulse" />
                  Criar meu site
                </a>
              </Button>

              {/* Secondary CTA */}
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-2 border-white/30 bg-white/5 hover:bg-white/10 hover:border-accent/50 text-white font-semibold text-base px-6 py-4 h-auto rounded-xl transition-all duration-300 w-full sm:w-auto group backdrop-blur-sm"
              >
                <a
                  href="https://wa.me/5541991832867?text=Olá%2C%20preciso%20de%20conserto%20de%20celular%20a%20domicílio"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2"
                >
                  <MessageCircle className="h-5 w-5 group-hover:text-accent transition-colors" />
                  Conserto de celular
                </a>
              </Button>
            </div>
            
            {/* Secondary Text with icons */}
            <p className="text-sm sm:text-base text-white/50 flex items-center gap-3 flex-wrap justify-center">
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 bg-accent rounded-full" />
                Atendimento rápido
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 bg-accent rounded-full" />
                Resposta em minutos
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 bg-accent rounded-full" />
                Sem compromisso
              </span>
            </p>
          </div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#081A2B] to-transparent z-10 pointer-events-none" />
    </section>
  )
}
