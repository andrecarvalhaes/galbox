import { useState } from 'react'
import Link from 'next/link'

export default function ChooseYourBox() {
  const [tamanho, setTamanho] = useState('')
  const [categoria, setCategoria] = useState('')
  const [exclusoes, setExclusoes] = useState('')

  const handleStartChoosing = () => {
    // Redirecionar para a página de produtos ou carrinho
    window.location.href = '/#catalogo'
  }

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto">
        <h2 className="text-3xl font-bold text-center mb-8">Escolha Seu Box</h2>
        <div className="max-w-2xl mx-auto bg-gray-50 p-8 rounded-lg shadow-lg">
          <p className="text-center mb-6 text-gray-600">
            Configure seu box surpresa personalizado. Defina suas preferências e deixe a sorte decidir!
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Tamanho</label>
              <select
                value={tamanho}
                onChange={(e) => setTamanho(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
              >
                <option value="">Selecione</option>
                <option value="P">P</option>
                <option value="M">M</option>
                <option value="G">G</option>
                <option value="GG">GG</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Categoria</label>
              <select
                value={categoria}
                onChange={(e) => setCategoria(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
              >
                <option value="">Selecione</option>
                <option value="Nacional">Nacional</option>
                <option value="Internacional">Internacional</option>
                <option value="Seleções">Seleções</option>
                <option value="Premium">Premium</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Times a Excluir</label>
              <input
                type="text"
                value={exclusoes}
                onChange={(e) => setExclusoes(e.target.value)}
                placeholder="Ex: Corinthians, Palmeiras"
                className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>
          </div>

          <div className="text-center">
            <button
              onClick={handleStartChoosing}
              className="bg-green-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors"
            >
              Ver Boxes Disponíveis
            </button>
            <p className="text-sm text-gray-500 mt-2">
              Ou navegue pelas nossas coleções abaixo
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}