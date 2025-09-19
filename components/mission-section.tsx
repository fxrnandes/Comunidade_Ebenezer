import { Button } from "@/components/ui/button"

export function MissionSection() {
  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="text-sm font-semibold text-teal-600 mb-4 uppercase tracking-wide">SOBRE A COMUNIDADE</div>
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6 text-balance">
              Nossa missão é fazer a fé transformar vidas.
            </h2>
            <p className="text-lg text-gray-600 mb-8 text-pretty">
              Acreditamos que a fé vai além das palavras e se torna uma força poderosa de mudança. Nosso propósito é
              aplicar os ensinamentos de Cristo de forma prática e relevante no dia a dia. Queremos equipar e inspirar
              você a viver o potencial que Deus lhe deu. Junte-se a nós e veja como uma fé ativa pode construir um
              futuro com mais esperança.
            </p>
            <Button variant="outline" className="border-teal-600 text-teal-600 hover:bg-teal-50 bg-transparent">
              Conheça nossa história
              <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Button>
          </div>

          <div className="relative">
            <div className="relative z-10">
              <img src="/images/congregation-worship.jpg" alt="Congregação em adoração" className="shadow-lg w-full" />
            </div>
            <div className="absolute -bottom-4 -right-4 w-full h-full bg-teal-600 -z-10"></div>
          </div>
        </div>
      </div>
    </section>
  )
}
