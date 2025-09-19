import { Button } from "@/components/ui/button"

export function Header() {
  return (
    <header className="bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <div className="flex items-center space-x-3">
              <a href="/">
              <img src="/images/logo-ebenezer.png" alt="Comunidade Ebenézer" className="h-12 w-auto" />
              </a>
            </div>
          </div>

          <nav className="hidden md:flex space-x-8">
            <a href="/" className="text-gray-700 hover:text-gray-900">
              Início
            </a>
            <a href="/about" className="text-gray-700 hover:text-gray-900">
              Sobre nós
            </a>
            <a href="/events" className="text-gray-700 hover:text-gray-900">
              Eventos
            </a>
            <a href="/blog" className="text-gray-700 hover:text-gray-900">
              Blog
            </a>
          </nav>

          <Button className="bg-teal-600 hover:bg-teal-700 text-white">Contribua</Button>
        </div>
      </div>
    </header>
  )
}
