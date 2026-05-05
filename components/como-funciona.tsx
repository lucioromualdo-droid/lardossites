import { MessageSquare, Palette, Rocket } from "lucide-react"

const etapas = [
  {
    numero: "01",
    icon: MessageSquare,
    titulo: "Contato",
    descricao: "Você entra em contato conosco pelo WhatsApp e conta sobre o seu projeto e necessidades.",
  },
  {
    numero: "02",
    icon: Palette,
    titulo: "Criação",
    descricao: "Nossa equipe desenvolve seu site com design exclusivo, otimizado para conversão e SEO.",
  },
  {
    numero: "03",
    icon: Rocket,
    titulo: "Resultado",
    descricao: "Seu site vai ao ar e começa a atrair novos clientes e gerar oportunidades de negócio.",
  },
]

export function ComoFunciona() {
  return (
    <section id="como-funciona" className="relative py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Como Funciona
          </h2>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            Um processo simples e transparente para desenvolver sua presença digital
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {etapas.map((etapa, index) => (
            <div key={etapa.titulo} className="relative">
              <div className="flex flex-col items-center text-center">
                <div className="relative mb-6">
                  <div className="w-20 h-20 bg-[#003366] border border-accent/30 rounded-full flex items-center justify-center">
                    <etapa.icon className="h-10 w-10 text-accent" />
                  </div>
                  <span className="absolute -top-2 -right-2 w-8 h-8 bg-accent rounded-full flex items-center justify-center text-sm font-bold text-[#001528]">
                    {etapa.numero}
                  </span>
                </div>
                
                <h3 className="text-xl font-semibold text-white mb-3">
                  {etapa.titulo}
                </h3>
                
                <p className="text-white/60">
                  {etapa.descricao}
                </p>
              </div>

              {index < etapas.length - 1 && (
                <div className="hidden md:block absolute top-10 left-[calc(50%+50px)] w-[calc(100%-100px)] h-0.5 bg-white/10" />
              )}
            </div>
          ))}
        </div>

        {/* Secondary service mention */}
        <p className="text-center text-sm text-white/40 mt-12">
          Também oferecemos{" "}
          <a 
            href="#conserto" 
            className="text-white/60 hover:text-accent underline underline-offset-2 transition-colors"
          >
            conserto de celulares e computadores a domicílio
          </a>.
        </p>
      </div>
    </section>
  )
}
