export default function HowItWorks() {
  return (
    <section className="py-16">
      <div className="container mx-auto">
        <h2 className="text-3xl font-bold text-center mb-8">Como Funciona</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="bg-green-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl font-bold text-green-600">1</span>
            </div>
            <h3 className="text-xl font-semibold mb-2">Escolha seu Box</h3>
            <p className="text-gray-600">Selecione o tamanho, categoria e defina suas preferências de times a excluir.</p>
          </div>
          <div className="text-center">
            <div className="bg-green-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl font-bold text-green-600">2</span>
            </div>
            <h3 className="text-xl font-semibold mb-2">Sorteio Automático</h3>
            <p className="text-gray-600">Nosso sistema seleciona aleatoriamente uma camisa dentro das suas regras.</p>
          </div>
          <div className="text-center">
            <div className="bg-green-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl font-bold text-green-600">3</span>
            </div>
            <h3 className="text-xl font-semibold mb-2">Receba sua Surpresa</h3>
            <p className="text-gray-600">Aguarde a entrega e desfrute da emoção de descobrir sua nova camisa!</p>
          </div>
        </div>
      </div>
    </section>
  )
}