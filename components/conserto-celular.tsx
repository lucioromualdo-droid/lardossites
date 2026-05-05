import Image from "next/image"
import { Button } from "@/components/ui/button"
import { MessageCircle, Check, MapPin, Clock } from "lucide-react"

export function ConsertoCelular() {
  const whatsappMessage = encodeURIComponent(`Fala, tudo bem? 👋
Sou da Lar dos Sites / Assistência técnica.
Me conta rapidinho:
👉 Qual problema do celular?
👉 Qual modelo?
👉 Sua região?
Já te passo um orçamento e disponibilidade 👍`)
  const whatsappLink = `https://wa.me/5541991832867?text=${whatsappMessage}`

  const benefits = [
    "Técnicos especializados",
    "Serviço com garantia",
    "Atendimento rápido",
    "Sem filas",
  ]

  return (
    <section id="conserto" className="py-20 bg-[#0B1D2A]">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* Left side - Text content */}
          <div className="flex-1 text-center lg:text-left">
            <span className="inline-block text-accent text-sm font-medium tracking-wide mb-4">
              Conserto de celular na sua região
            </span>
            
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight mb-6">
              Conserto e Manutenção de Celulares{" "}
              <span className="text-accent">sem Sair de Casa</span>
            </h2>
            
            <p className="text-white/70 text-lg mb-8 max-w-xl mx-auto lg:mx-0">
              Atendimento rápido no conforto da sua casa, com técnicos especializados e garantia.
            </p>

            <ul className="space-y-3 mb-8">
              {benefits.map((benefit, index) => (
                <li key={index} className="flex items-center gap-3 justify-center lg:justify-start">
                  <span className="flex items-center justify-center w-5 h-5 rounded-full bg-accent">
                    <Check className="w-3 h-3 text-black" />
                  </span>
                  <span className="text-white/90">{benefit}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-col items-center lg:items-start gap-3">
              <Button
                asChild
                size="lg"
                className="bg-accent hover:bg-accent/90 text-black font-bold px-8 py-6 text-lg rounded-xl shadow-[0_6px_24px_rgba(255,215,0,0.3)] hover:shadow-[0_8px_32px_rgba(255,215,0,0.4)] hover:scale-105 transition-all duration-300"
              >
                <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                  <MessageCircle className="w-5 h-5" />
                  Chamar Técnico no WhatsApp
                </a>
              </Button>
              
              <span className="text-white/60 text-sm flex items-center gap-1.5">
                Resposta rápida <span className="text-white/40">•</span> Atendimento direto pelo WhatsApp
              </span>
              
              {/* Urgency text */}
              <div className="flex items-center gap-2 mt-2 text-accent/80 text-sm font-medium">
                <Clock className="w-4 h-4" />
                <span>Atendimento hoje mesmo (sujeito à disponibilidade)</span>
              </div>
              
              {/* Location */}
              <div className="flex items-center gap-2 text-white/50 text-sm">
                <MapPin className="w-4 h-4" />
                <span>Atendimento em Pontal do Paraná e região</span>
              </div>
            </div>
          </div>

          {/* Right side - Image */}
          <div className="flex-1 w-full max-w-lg lg:max-w-none">
            <div className="relative rounded-xl overflow-hidden shadow-2xl shadow-black/30">
              {/* Dark overlay */}
              <div className="absolute inset-0 bg-black/10 z-10" />
              <Image
                src="/images/banner-conserto.png"
                alt="Técnico especializado realizando conserto de celular"
                width={600}
                height={400}
                className="w-full h-auto object-cover saturate-[0.9]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
