import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Clock, User } from "lucide-react"

const blogPosts = [
  {
    id: "escapulario-fe-protecao",
    title: "O Escapulário: Um sinal de fé e proteção.",
    image: "/images/escapulario-religious.jpg",
    readTime: "09 min",
    author: "Padre Marcos",
  },
  {
    id: "poder-santo-terco",
    title: "O Poder do Santo Terço",
    image: "/images/rosary-prayer.jpg",
    readTime: "09 min",
    author: "Padre Marcos",
  },
  {
    id: "eucaristia-milagre-cristo",
    title: "Eucaristia: O milagre de Cristo.",
    image: "/images/eucharist-host.jpg",
    readTime: "09 min",
    author: "Padre Marcos",
  },
  {
    id: "escapulario-fe-protecao-2",
    title: "O Escapulário: Um sinal de fé e proteção.",
    image: "/images/noite-caldo-hero.jpg",
    readTime: "09 min",
    author: "Padre Marcos",
  },
]

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <p className="text-teal-600 font-medium text-sm uppercase tracking-wide mb-4">BLOG</p>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 text-balance">
            Mergulhe em reflexões
            <br />
            que fortalecem a jornada.
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Acreditamos que o crescimento espiritual acontece quando caminhamos juntos.
          </p>
        </div>

        {/* Blog Posts Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {blogPosts.map((post) => (
            <article
              key={post.id}
              className="bg-white overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300"
            >
              <div className="relative">
                <img src={post.image || "/placeholder.svg"} alt={post.title} className="w-full h-64 object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              </div>

              <div className="p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4 line-clamp-2">{post.title}</h2>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4 text-sm text-gray-500">
                    <div className="flex items-center space-x-1">
                      <Clock className="w-4 h-4" />
                      <span>{post.readTime}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <User className="w-4 h-4" />
                      <span>{post.author}</span>
                    </div>
                  </div>

                  <Button
                    asChild
                    variant="outline"
                    size="sm"
                    className="border-teal-600 text-teal-600 hover:bg-teal-600 hover:text-white bg-transparent"
                  >
                    <a href={`/blog/${post.id}`}>Leia mais →</a>
                  </Button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Pagination */}
        <div className="flex justify-center items-center space-x-2">
          <Button variant="outline" size="sm" className="w-8 h-8 p-0 bg-transparent">
            ←
          </Button>
          <Button variant="outline" size="sm" className="w-8 h-8 p-0 bg-transparent">
            1
          </Button>
          <Button size="sm" className="w-8 h-8 p-0 bg-teal-600 hover:bg-teal-700">
            2
          </Button>
          <Button variant="outline" size="sm" className="w-8 h-8 p-0 bg-transparent">
            3
          </Button>
          <span className="text-gray-400">...</span>
          <Button variant="outline" size="sm" className="w-8 h-8 p-0 bg-transparent">
            10
          </Button>
          <Button variant="outline" size="sm" className="w-8 h-8 p-0 bg-transparent">
            →
          </Button>
        </div>
      </main>

      <Footer />
    </div>
  )
}
