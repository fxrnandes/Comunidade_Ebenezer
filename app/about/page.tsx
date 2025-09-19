import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Hero Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          <div className="space-y-6">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-4">Comunidade Ebenézer</h1>
              <h2 className="text-2xl text-gray-700 mb-8">Conheça nossa história</h2>
            </div>

            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla ullamcorper ante ac dolor ultricies
                rhoncus. Nunc blandit consequat dapibus. Nullam eleifend pulvinar ante, vel consequat est fermentum ut.
                Mauris suscipit elit ut urna placerat rhoncus. Cras blandit pulvinar arcu, quis auctor nisl molestie ac.
                Nunc sit amet felis id neque vulputate lobortis eu vel ligula. Integer vel tellus in enim venenatis.
              </p>

              <p>
                Ut placerat ut sapien sed varius. Praesent vel tortor eleifend, ultrices tellus condimentum, facilisis
                magna. Phasellus leo elit, pellentesque ut sapien a, dignissim ultricies ligula. Nullam tempor erat at
                nisl dapibus feugiat. Donec in accumsan nisl. Sed eleifend tristique sem, quis cursus ex hendrerit nec.
                Cras justo ante, dictum dictum sagittis eget, suscipit eu elit. Quisque vestibulum massa vel ex
                consequat lorem. Suspendisse non ante non est ultrices mattis. Morbi pellentesque elit sit amet luctus
                eleifend. Sed orci nisi, imperdiet eget cursus ac, bibendum non sem. Integer porttitor leo nulla. Fusce
                in congue nunc. Aenean iaculis velit ac gravida congue. Fusce odio ex odio ut eleifend porta. Ut porta
                lorem enim, vestibulum et ultrices ut, maximus non orci.
              </p>

              <p>
                Phasellus vel mauris nec nibh placerat dapibus. Integer hendrerit, sem sed tristique fermentum, quam
                nunc porta purus, sed molestie erat ligula vitae sem. Vivamus ut amet dolor ut nunc vulputate mollis non
                ac purus. Vestibulum non leo nisl. Pellentesque maximus tristique vehicula. Nunc porta non eros sit amet
                dignissim. Sed semper nisl in nunc pharetra, efficitur pulvinar enim imperdiet. Etiam auctor leo lorem,
                sit amet lorem enim, vestibulum et ultrices ut, maximus non orci.
              </p>
            </div>
          </div>

          <div className="relative">
            <div className="relative">
              <img
                src="/images/church-exterior-about.jpg"
                alt="Igreja Comunidade Ebenézer"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute -bottom-6 -right-6 w-full h-full bg-teal-600 -z-10"></div>
            </div>
          </div>
        </div>

        {/* Bible Quote */}
        <div className="text-center py-12 border-t border-b border-gray-200 mb-20">
          <blockquote className="text-2xl font-medium text-gray-900">
            "Até aqui nos ajudou o Senhor." — 1 Samuel 7:12
          </blockquote>
        </div>

        {/* Mission Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="relative">
                <img
                  src="/images/church-tower-mission.jpg"
                  alt="Torre da Igreja"
                  className="w-full h-48 object-cover"
                />
                <div className="absolute -bottom-3 -right-3 w-full h-full bg-teal-600 -z-10"></div>
              </div>
              <div className="relative">
                <img
                  src="/images/church-interior-ornate.jpg"
                  alt="Interior da Igreja"
                  className="w-full h-48 object-cover"
                />
                <div className="absolute -bottom-3 -right-3 w-full h-full bg-teal-600 -z-10"></div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="text-3xl font-bold text-gray-900">Nossa missão</h3>

            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla ullamcorper ante ac dolor ultricies
                rhoncus. Nunc blandit consequat dapibus. Nullam eleifend pulvinar ante, vel consequat est fermentum ut.
                Mauris suscipit elit ut urna placerat rhoncus. Cras blandit pulvinar arcu, quis auctor nisl molestie ac.
                Nunc sit amet felis id neque vulputate lobortis eu vel ligula. Integer vel tellus in enim venenatis
                rhoncus suscipit at enim.
              </p>

              <p>
                Ut placerat ut sapien sed varius. Praesent vel tortor eleifend, ultrices tellus condimentum, facilisis
                magna. Phasellus leo elit, pellentesque ut sapien a, dignissim ultricies ligula. Nullam tempor erat at
                nisl dapibus feugiat. Donec in accumsan nisl. Sed eleifend tristique sem, quis cursus ex hendrerit nec.
                Cras justo ante, dictum dictum sagittis eget, suscipit eu elit. Quisque vestibulum massa vel ex
                consequat lorem. Suspendisse non ante non est ultrices mattis. Morbi pellentesque elit sit amet luctus
                eleifend. Sed orci nisi, imperdiet eget cursus ac, bibendum non sem. Integer porttitor leo nulla. Fusce
                in congue nunc. Aenean iaculis velit ac gravida congue. Fusce odio ex odio ut eleifend porta.
              </p>

              <p>
                Phasellus vel mauris nec nibh placerat dapibus. Integer hendrerit, sem sed tristique fermentum, quam
                nunc porta purus, sed molestie erat ligula vitae sem. Vivamus ut amet dolor ut nunc vulputate mollis non
                ac purus. Vestibulum non leo nisl. Pellentesque maximus tristique vehicula. Nunc porta non eros sit amet
                dignissim. Sed semper nisl in nunc pharetra, efficitur pulvinar enim imperdiet. Etiam auctor leo lorem,
                sit amet eleifend eros porttitor ut. Cras quis cursus purus, sed dignissim ligula. In lorem enim,
                vestibulum et ultrices ut, maximus non orci.
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
