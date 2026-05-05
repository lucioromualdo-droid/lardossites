import { Button } from "@/components/ui/button"
import { MessageCircle, Mail, MapPin } from "lucide-react"

export function Contato() {
  return (
    <section id="contato" className="relative py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Vamos Conversar?
          </h2>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            Entre em contato agora mesmo e descubra como podemos ajudar sua empresa a crescer na internet
          </p>
        </div>

        <div className="flex flex-col items-center gap-8">
          <Button
            asChild
            size="lg"
            className="bg-accent hover:bg-accent/90 text-[#001528] font-bold text-xl px-12 py-8 h-auto shadow-lg hover:shadow-accent/20 hover:shadow-xl transition-all"
          >
            <a
              href="https://wa.me/5541991832867?text=Olá%2C%20preciso%20de%20conserto%20de%20celular%20a%20domicílio"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3"
            >
              <MessageCircle className="h-7 w-7" />
              Falar no WhatsApp Agora
            </a>
          </Button>

          <div className="flex flex-col sm:flex-row items-center gap-6 text-white/50 text-sm">
            <div className="flex items-center gap-2">
              <Mail className="h-4 w-4" />
              <span>contato@luciodigital.com.br</span>
            </div>
            <div className="hidden sm:block w-1 h-1 bg-white/30 rounded-full" />
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4" />
              <span>São Paulo, SP</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
