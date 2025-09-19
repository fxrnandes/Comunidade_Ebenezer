import { Calendar, Clock, MapPin } from "lucide-react"

export function HeroSection() {
  return (
    <section className="bg-gray-50 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl lg:text-5xl font-bold text-[#002F34] mb-6 text-balance">
              Bem-vindo à Comunidade Ebenézer
            </h1>
            <p className="text-lg text-[#002f34c7] mb-8 text-pretty">
              Unimos fé, comunhão e amor. Encontre paz, esperança e conexão com Deus em nossos encontros. Junte-se a
              nós!
            </p>

            <div className="mb-8">
              <h3 className="text-xl font-semibold text-[#002F34] mb-4">Próximo evento</h3>
              <div className="flex items-start space-x-4">
                <img
                  src="/images/retiro-event.jpg"
                  alt="Retiro Ebenézer 2025"
                  className="w-20 h-20 rounded-lg object-cover"
                />
                <div>
                  <h4 className="font-semibold text-[#002F34] mb-2">Retiro Ebenézer 2025</h4>
                  <div className="space-y-1 text-sm text-[#002f34c7]">
                    <div className="flex items-center space-x-2">
                      <Calendar className="w-4 h-4" />
                      <span>25/07/2025</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Clock className="w-4 h-4" />
                      <span>A partir das 13:00</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <MapPin className="w-4 h-4" />
                      <span>Salão social Comunidade Ebenézer</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="relative z-10">
              <img src="/images/church-building-hero.jpg" alt="Igreja Ebenézer" className="shadow-lg w-full" />
            </div>
            <div className="absolute -bottom-4 -right-4 w-full h-full bg-teal-600 -z-10"></div>
          </div>
        </div>
      </div>
    </section>
  )
}
