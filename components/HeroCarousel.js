import { useState, useEffect } from 'react'

const banners = [
  {
    id: 1,
    bgClass: 'bg-gradient-to-r from-green-500 to-blue-500',
    title: 'Descubra a Emoção dos Boxes Surpresa',
    subtitle: 'Camisas de futebol aleatórias esperando por você!'
  },
  {
    id: 2,
    bgClass: 'bg-gradient-to-r from-blue-500 to-purple-500',
    title: 'Coleção Nacional',
    subtitle: 'Os melhores times brasileiros em um box'
  },
  {
    id: 3,
    bgClass: 'bg-gradient-to-r from-red-500 to-yellow-500',
    title: 'Internacional Premium',
    subtitle: 'Estrelas mundiais no seu guarda-roupa'
  }
]

export default function HeroCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % banners.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % banners.length)
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + banners.length) % banners.length)

  return (
    <section className="relative h-screen overflow-hidden flex items-center justify-center">
      {banners.map((banner, index) => (
        <div
          key={banner.id}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentSlide ? 'opacity-100' : 'opacity-0'
          } ${banner.bgClass}`}
        >
          <div className="bg-black bg-opacity-50 h-full flex items-center justify-center text-white">
            <div className="text-center">
              <h1 className="text-4xl font-bold mb-4">{banner.title}</h1>
              <p className="text-xl mb-8">{banner.subtitle}</p>
              <a href="#catalogo" className="bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700">Explorar Boxes</a>
            </div>
          </div>
        </div>
      ))}
      
      <button onClick={prevSlide} className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-50 p-2 rounded-full hover:bg-opacity-75">
        ‹
      </button>
      <button onClick={nextSlide} className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-50 p-2 rounded-full hover:bg-opacity-75">
        ›
      </button>
      
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
        {banners.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full ${
              index === currentSlide ? 'bg-white' : 'bg-white bg-opacity-50'
            }`}
          />
        ))}
      </div>
    </section>
  )
}