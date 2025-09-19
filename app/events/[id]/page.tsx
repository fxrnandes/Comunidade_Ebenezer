import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Calendar, Clock, MapPin, ArrowLeft } from "lucide-react"
import Link from "next/link"

// Mock data for events - in a real app this would come from a database
const eventData = {
  1: {
    title: "Noite do Caldo",
    date: "15/07/2025",
    time: "A partir das 19:00",
    location: "Salão social Comunidade Ebenézer",
    image: "/images/noite-caldo-hero.jpg",
    description:
      "O inverno chegou e com ele a vontade de se aquecer com uma boa comida e em ótima companhia! É com grande alegria que a nossa comunidade se reúne para a tradicional Noite do Caldo.",
    fullDescription:
      "Venha compartilhar conosco um momento delicioso de comunhão e fraternidade. Teremos uma variedade de caldos preparados com muito carinho, perfeitos para aquecer sua noite e fortalecer nossos laços. Traga sua família e seus amigos para uma noite de sabor e alegria.",
    items: [
      "Caldo de Mandioca com Carne Seca",
      "Caldo Verde Cremoso",
      "Caldo de Feijão Amigo",
      "Opção Vegetariana: Caldo de Legumes da Estação",
    ],
    additionalInfo: "Todos os caldos serão acompanhados de pães, torradas, cheiro-verde e queijo ralado.",
    finalNote:
      "Sua presença é o ingrediente principal para o sucesso do nosso encontro! Todo o valor arrecadado será destinado às obras de caridade da nossa paróquia.",
  },
  2: {
    title: "Aniversário da Cidade",
    date: "25/07/2025",
    time: "A partir das 19:00",
    location: "Salão social Comunidade Ebenézer",
    image: "/images/aniversario-cidade-event.jpg",
    description: "Celebramos juntos o aniversário da nossa querida cidade com uma noite especial de confraternização.",
    fullDescription:
      "Uma noite dedicada à celebração da nossa cidade e da nossa comunidade. Venha participar deste momento especial de gratidão e união.",
    items: ["Apresentações culturais", "Jantar especial", "Música ao vivo", "Momento de oração pela cidade"],
    additionalInfo: "Haverá apresentações especiais e momentos de reflexão sobre nossa história local.",
    finalNote: "Sua participação fortalece os laços da nossa comunidade e celebra nossa identidade local.",
  },
}

export default function EventDetailsPage({ params }: { params: { id: string } }) {
  const eventId = Number.parseInt(params.id)
  const event = eventData[eventId as keyof typeof eventData]

  if (!event) {
    return <div>Evento não encontrado</div>
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <Link href="/events" className="inline-flex items-center text-gray-600 hover:text-gray-900 mb-6">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Voltar
        </Link>

        {/* Event Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{event.title}</h1>

          <div className="flex flex-wrap gap-6 text-gray-600">
            <div className="flex items-center">
              <Calendar className="h-4 w-4 mr-2 text-teal-600" />
              <span>{event.date}</span>
            </div>
            <div className="flex items-center">
              <Clock className="h-4 w-4 mr-2 text-teal-600" />
              <span>{event.time}</span>
            </div>
            <div className="flex items-center">
              <MapPin className="h-4 w-4 mr-2 text-teal-600" />
              <span>{event.location}</span>
            </div>
          </div>
        </div>

        {/* Event Image */}
        <div className="mb-8">
          <img src={event.image || "/placeholder.svg"} alt={event.title} className="w-full h-64 md:h-80 object-cover" />
        </div>

        {/* Event Content */}
        <div className="prose prose-lg max-w-none">
          <p className="text-gray-700 mb-6 leading-relaxed">{event.description}</p>

          <p className="text-gray-700 mb-8 leading-relaxed">{event.fullDescription}</p>

          <h2 className="text-2xl font-bold text-gray-900 mb-4">O que teremos:</h2>

          <ul className="list-disc list-inside space-y-2 mb-6 text-gray-700">
            {event.items.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>

          <p className="text-gray-700 mb-6 leading-relaxed">{event.additionalInfo}</p>

          <p className="text-gray-700 leading-relaxed">{event.finalNote}</p>
        </div>
      </main>

      <Footer />
    </div>
  )
}
