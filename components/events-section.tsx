import { Button } from "@/components/ui/button"
import { Calendar, Clock, MapPin } from "lucide-react"

export function EventsSection() {
  return (
    <section className="bg-gray-50 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <div className="text-sm font-semibold text-teal-600 mb-4 uppercase tracking-wide">EVENTOS FUTUROS</div>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
            <div className="lg:max-w-md">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6 text-balance">
                Fortaleça sua fé em um ambiente de união.
              </h2>
              <p className="text-lg text-gray-600 mb-8 text-pretty">
                Acreditamos que o crescimento espiritual acontece quando caminhamos juntos. Por isso, cada encontro,
                palestra ou celebração é pensado como uma ponte para conectar você mais profundamente com Deus e com a
                nossa comunidade. São momentos criados para inspirar, fortalecer sua jornada e construir laços
                verdadeiros.
              </p>
              <Button className="bg-teal-600 hover:bg-teal-700 text-white">
                Visualizar todos os eventos
                <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Button>
            </div>

            <div className="grid md:grid-cols-2 gap-6 lg:flex-1 lg:max-w-2xl">
              <div className="bg-white rounded-lg overflow-hidden shadow-sm">
                <img src="/images/noite-caldo-event.jpg" alt="Noite do Caldo" className="w-full h-48 object-cover" />
                <div className="p-6">
                  <h3 className="font-semibold text-gray-900 mb-4">Noite do Caldo</h3>
                  <div className="space-y-3 text-sm text-gray-600">
                    <div className="flex items-center space-x-2">
                      <Calendar className="w-4 h-4 text-teal-600" />
                      <span>15/07/2025</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Clock className="w-4 h-4 text-teal-600" />
                      <span>A partir das 19:00</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <MapPin className="w-4 h-4 text-teal-600" />
                      <span>Salão social Comunidade Ebenézer</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg overflow-hidden shadow-sm">
                <img
                  src="/images/aniversario-cidade-event.jpg"
                  alt="Aniversário da Cidade"
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <h3 className="font-semibold text-gray-900 mb-4">Aniversário da Cidade</h3>
                  <div className="space-y-3 text-sm text-gray-600">
                    <div className="flex items-center space-x-2">
                      <Calendar className="w-4 h-4 text-teal-600" />
                      <span>25/07/2025</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Clock className="w-4 h-4 text-teal-600" />
                      <span>A partir das 19:00</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <MapPin className="w-4 h-4 text-teal-600" />
                      <span>Salão social Comunidade Ebenézer</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
