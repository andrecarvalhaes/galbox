export default function BoxWithFriends() {
  return (
    <section className="py-16 bg-gradient-to-r from-blue-500 to-purple-600 text-white">
      <div className="container mx-auto text-center">
        <h2 className="text-3xl font-bold mb-4">Box com a Galera</h2>
        <p className="text-xl mb-8 max-w-2xl mx-auto">
          Transforme a experiência em uma festa! Compre boxes para você e seus amigos e descubram juntos as surpresas.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div className="bg-white bg-opacity-20 p-6 rounded-lg backdrop-blur-sm">
            <div className="text-4xl mb-4">🎉</div>
            <h3 className="text-xl font-semibold mb-2">Compartilhe a Emoção</h3>
            <p>Abra os boxes juntos e celebre cada descoberta!</p>
          </div>

          <div className="bg-white bg-opacity-20 p-6 rounded-lg backdrop-blur-sm">
            <div className="text-4xl mb-4">👥</div>
            <h3 className="text-xl font-semibold mb-2">Para Grupos</h3>
            <p>Ideal para torcidas organizadas, amigos ou família.</p>
          </div>

          <div className="bg-white bg-opacity-20 p-6 rounded-lg backdrop-blur-sm">
            <div className="text-4xl mb-4">🏆</div>
            <h3 className="text-xl font-semibold mb-2">Crie Memórias</h3>
            <p>Momentos únicos que ficarão na memória de todos.</p>
          </div>
        </div>

        <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
          Saiba Mais Sobre Grupos
        </button>
      </div>
    </section>
  )
}