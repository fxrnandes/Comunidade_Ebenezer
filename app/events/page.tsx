import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Calendar, Clock, MapPin } from "lucide-react"
import Link from "next/link"

export default function EventsPage() {
  const events = [
    {
      id: 1,
      title: "Noite do Caldo",
      date: "15/07/2025",
      time: "A partir das 19:00",
      location: "Salão social Comunidade Ebenézer",
      image: "/images/noite-caldo-event.jpg",
    },
    {
      id: 2,
      title: "Aniversário da Cidade",
      date: "25/07/2025",
      time: "A partir das 19:00",
      location: "Salão social Comunidade Ebenézer",
      image: "/images/aniversario-cidade-event.jpg",
    },
    {
      id: 3,
      title: "Noite do Caldo",
      date: "15/07/2025",
      time: "A partir das 19:00",
      location: "Salão social Comunidade Ebenézer",
      image: "/images/noite-caldo-event.jpg",
    },
    {
      id: 4,
      title: "Aniversário da Cidade",
      date: "25/07/2025",
      time: "A partir das 19:00",
      location: "Salão social Comunidade Ebenézer",
      image: "/images/aniversario-cidade-event.jpg",
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Header Section */}
        <div className="text-center mb-16">
          <p className="text-teal-600 font-medium text-sm uppercase tracking-wide mb-4">EVENTOS FUTUROS</p>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 text-balance">
            Fortaleça sua fé em
            <br />
            um ambiente de união.
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Acreditamos que o crescimento espiritual acontece quando caminhamos juntos.
          </p>
        </div>

        {/* Events Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {events.map((event) => (
            <div key={event.id} className="bg-white overflow-hidden shadow-sm">
              <div className="relative">
                <img src={event.image || "/placeholder.svg"} alt={event.title} className="w-full h-64 object-cover" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">{event.title}</h3>

                <div className="space-y-3 mb-6">
                  <div className="flex items-center text-gray-600">
                    <Calendar className="h-4 w-4 mr-3 text-teal-600" />
                    <span className="text-sm">{event.date}</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <Clock className="h-4 w-4 mr-3 text-teal-600" />
                    <span className="text-sm">{event.time}</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <MapPin className="h-4 w-4 mr-3 text-teal-600" />
                    <span className="text-sm">{event.location}</span>
                  </div>
                </div>

                <Link href={`/events/${event.id}`}>
                  <Button variant="outline" className="border-teal-600 text-teal-600 hover:bg-teal-50 bg-transparent">
                    Leia mais
                    <svg className="ml-2 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </Button>
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination */}
        <div className="flex justify-center items-center space-x-2">
          <Button variant="outline" size="sm" className="p-2 bg-transparent">
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </Button>

          <Button variant="outline" size="sm" className="bg-teal-600 text-white border-teal-600">
            1
          </Button>
          <Button variant="outline" size="sm">
            2
          </Button>
          <Button variant="outline" size="sm">
            3
          </Button>
          <span className="text-gray-400 px-2">...</span>
          <Button variant="outline" size="sm">
            10
          </Button>

          <Button variant="outline" size="sm" className="p-2 bg-transparent">
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Button>
        </div>
      </main>

      <Footer />
    </div>
  )
}
