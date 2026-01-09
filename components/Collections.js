const collections = [
  {
    id: 1,
    name: 'Nacional',
    bgClass: 'bg-gradient-to-br from-green-400 to-green-600',
    description: 'Times brasileiros icônicos'
  },
  {
    id: 2,
    name: 'Internacional',
    bgClass: 'bg-gradient-to-br from-blue-400 to-blue-600',
    description: 'Estrelas do futebol mundial'
  },
  {
    id: 3,
    name: 'Seleções',
    bgClass: 'bg-gradient-to-br from-yellow-400 to-yellow-600',
    description: 'As melhores seleções nacionais'
  },
  {
    id: 4,
    name: 'Premium',
    bgClass: 'bg-gradient-to-br from-purple-400 to-purple-600',
    description: 'Edições especiais e limitadas'
  }
]

export default function Collections() {
  return (
    <section className="py-16 bg-gray-100">
      <div className="container mx-auto">
        <h2 className="text-3xl font-bold text-center mb-8">Nossas Coleções</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {collections.map(collection => (
            <div key={collection.id} className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
              <div className={`w-full h-48 ${collection.bgClass} flex items-center justify-center text-white text-4xl font-bold`}></div>
              <div className="p-4">
                <h3 className="text-xl font-semibold mb-2">{collection.name}</h3>
                <p className="text-gray-600 mb-4">{collection.description}</p>
                <a href={`/colecao/${collection.id}`} className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">Ver Coleção</a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}