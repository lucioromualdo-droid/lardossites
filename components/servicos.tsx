import { Globe, ShoppingCart, Users, Wrench } from "lucide-react"

const servicos = [
  {
    icon: Wrench,
    titulo: "Conserto de Celulares e Computadores",
    descricao: "Conserto rápido de smartphones, tablets e computadores com atendimento a domicílio e garantia.",
  },
  {
    icon: Globe,
    titulo: "Criação de Sites",
    descricao: "Sites institucionais modernos e responsivos que transmitem profissionalismo e credibilidade para sua marca.",
  },
  {
    icon: ShoppingCart,
    titulo: "E-commerce",
    descricao: "Lojas virtuais completas e otimizadas para conversão, com integração de pagamentos e gestão simplificada.",
  },
  {
    icon: Users,
    titulo: "Presença Online",
    descricao: "Estratégias de SEO e marketing digital para posicionar sua empresa nas primeiras páginas do Google.",
  },
]

export function Servicos() {
  return (
    <section id="servicos" className="relative py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Nossos Serviços
          </h2>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            Soluções digitais completas para impulsionar o crescimento do seu negócio
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {servicos.map((servico) => (
            <div 
              key={servico.titulo} 
              className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-8 hover:bg-white/10 transition-all hover:border-accent/30"
            >
              <div className="text-center">
                <div className="mx-auto w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mb-6">
                  <servico.icon className="h-8 w-8 text-accent" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">{servico.titulo}</h3>
                <p className="text-white/60">
                  {servico.descricao}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
