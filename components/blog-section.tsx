import { Button } from "@/components/ui/button"
import { Clock, User } from "lucide-react"

export function BlogSection() {
  const blogPosts = [
    {
      title: "O Escapulário: Um sinal de fé e proteção.",
      image: "/religious-scapular-necklace-on-wood.jpg",
      readTime: "09 min",
      author: "Pastor Marcos",
    },
    {
      title: "O Poder do Santo Terço",
      image: "/rosary-beads-in-hands-prayer.jpg",
      readTime: "09 min",
      author: "Pastor Marcos",
    },
    {
      title: "Eucaristia: O milagre de Cristo.",
      image: "/communion-host-eucharist-hands.jpg",
      readTime: "09 min",
      author: "Pastor Marcos",
    },
  ]

  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-12">
          <div>
            <div className="text-sm font-semibold text-teal-600 mb-4 uppercase tracking-wide">BLOG</div>
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 text-balance">
              Mergulhe em reflexões que fortalecem a jornada.
            </h2>
          </div>
          <Button
            variant="outline"
            className="border-teal-600 text-teal-600 hover:bg-teal-50 hidden lg:flex bg-transparent"
          >
            Visualizar todos os eventos
            <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => (
            <article
              key={index}
              className="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow"
            >
              <img src={post.image || "/placeholder.svg"} alt={post.title} className="w-full h-48 object-cover" />
              <div className="p-6">
                <h3 className="font-semibold text-gray-900 mb-4 text-balance">{post.title}</h3>
                <div className="flex items-center justify-between text-sm text-gray-600">
                  <div className="flex items-center space-x-2">
                    <Clock className="w-4 h-4" />
                    <span>{post.readTime}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <User className="w-4 h-4" />
                    <span>{post.author}</span>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 text-center lg:hidden">
          <Button variant="outline" className="border-teal-600 text-teal-600 hover:bg-teal-50 bg-transparent">
            Visualizar todos os eventos
            <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Button>
        </div>
      </div>
    </section>
  )
}
