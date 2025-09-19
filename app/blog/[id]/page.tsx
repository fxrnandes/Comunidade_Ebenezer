import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Clock, User } from "lucide-react"

const blogData = {
  "escapulario-fe-protecao": {
    title: "O Escapulário: Um sinal de fé e proteção.",
    author: "Padre Marcos",
    readTime: "09 min",
    image: "/images/eucharist-host-hero.jpg",
    content: {
      intro:
        'Em cada Missa, vivemos o momento mais sublime e central da nossa fé: a celebração da Eucaristia. Mas, o que realmente significa este sacramento? Por que é tão central na vida cristã? A palavra "Eucaristia" vem do grego e significa "Ação de Graças". É a nossa forma de agradecer a Deus pelo maior presente que já recebemos: Jesus Cristo.',
      sections: [
        {
          title: "O Dom da Presença Real",
          content:
            'Na Última Ceia, Jesus tomou o pão e disse aos seus discípulos: "Tomai e comei, isto é o meu corpo... Tomai e bebei, isto é o meu sangue" (cf. Mateus 26, 26-28). Ele não disse que aquilo simbolizava seu corpo e sangue. Pela força do Espírito Santo e pelas palavras da consagração, aquele milagre se repete em cada altar. O pão se torna verdadeiramente o Corpo de Cristo, e o vinho se transforma no Sangue de Cristo. Isso é o que chamamos de Presença Real.',
        },
        {
          title: "O Alimento para a Jornada",
          content:
            "Assim como nosso corpo precisa de alimento para ter força, nossa alma precisa de alimento espiritual para caminhar pela fé. A Eucaristia é o Pão da Vida, o alimento que nos fortalece, nos purifica dos pecados veniais e nos une mais intimamente a Cristo e a toda a Igreja. Ao receber a Comunhão, Jesus vem morar em nós, transformando nosso coração, fazendo-nos participar do próprio Cristo em nosso coração.",
        },
        {
          title: "Viver a Eucaristia",
          content:
            "Este encontro com Jesus não termina a boa nova em missão. Ao sermos alimentados por Cristo, somos chamados a Cristo para o mundo, levando amor, perdão e serviço a todos que encontramos. Que na próxima vez que participarmos da Santa Missa, possamos fazê-lo com um coração mais consciente e grato por este dom inestimável.",
        },
      ],
    },
  },
}

interface BlogPostPageProps {
  params: {
    id: string
  }
}

export default function BlogPostPage({ params }: BlogPostPageProps) {
  const post = blogData[params.id as keyof typeof blogData]

  if (!post) {
    return <div>Post não encontrado</div>
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <Button asChild variant="ghost" className="mb-6 text-gray-600 hover:text-gray-900">
          <a href="/blog" className="flex items-center space-x-2">
            <ArrowLeft className="w-4 h-4" />
            <span>Voltar</span>
          </a>
        </Button>

        {/* Post Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{post.title}</h1>

          <div className="flex items-center space-x-4 text-sm text-gray-500 mb-6">
            <div className="flex items-center space-x-1">
              <User className="w-4 h-4" />
              <span>{post.author}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Clock className="w-4 h-4" />
              <span>{post.readTime}</span>
            </div>
          </div>
        </div>

        {/* Hero Image */}
        <div className="mb-8">
          <img src={post.image || "/placeholder.svg"} alt={post.title} className="w-full h-64 md:h-80 object-cover" />
        </div>

        {/* Post Content */}
        <article className="prose prose-lg max-w-none">
          <p className="text-gray-700 leading-relaxed mb-8">{post.content.intro}</p>

          {post.content.sections.map((section, index) => (
            <div key={index} className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">{section.title}</h2>
              <p className="text-gray-700 leading-relaxed">{section.content}</p>
            </div>
          ))}
        </article>
      </main>

      <Footer />
    </div>
  )
}
