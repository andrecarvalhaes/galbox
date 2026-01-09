import { useState } from 'react'
import Header from '../../components/Header'
import Footer from '../../components/Footer'

export default function Produto({ product }) {
  const [tamanho, setTamanho] = useState('')
  const [categoria, setCategoria] = useState('')
  const [exclusoes, setExclusoes] = useState('')

  const handleAddToCart = () => {
    // Lógica para adicionar ao carrinho
    alert('Adicionado ao carrinho!')
  }

  return (
    <div>
      <Header />
      <div className="container mx-auto py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <div className="w-full h-96 bg-gradient-to-br from-green-400 to-blue-600 flex items-center justify-center text-white text-6xl font-bold">
              BOX
            </div>
          </div>
          <div>
            <h1 className="text-3xl font-bold mb-4">{product.name}</h1>
            <p className="text-2xl font-bold text-green-600 mb-4">R$ {product.price.toFixed(2)}</p>
            <p className="mb-4">Descrição do produto...</p>
            
            <div className="mb-4">
              <label className="block mb-2">Tamanho:</label>
              <select value={tamanho} onChange={(e) => setTamanho(e.target.value)} className="w-full p-2 border">
                <option value="">Selecione</option>
                <option value="P">P</option>
                <option value="M">M</option>
                <option value="G">G</option>
                <option value="GG">GG</option>
              </select>
            </div>
            
            <div className="mb-4">
              <label className="block mb-2">Categoria:</label>
              <select value={categoria} onChange={(e) => setCategoria(e.target.value)} className="w-full p-2 border">
                <option value="">Selecione</option>
                <option value="Nacional">Nacional</option>
                <option value="Internacional">Internacional</option>
                <option value="Seleções">Seleções</option>
              </select>
            </div>
            
            <div className="mb-4">
              <label className="block mb-2">Times a excluir (separados por vírgula):</label>
              <input type="text" value={exclusoes} onChange={(e) => setExclusoes(e.target.value)} className="w-full p-2 border" />
            </div>
            
            <button onClick={handleAddToCart} className="bg-green-600 text-white px-6 py-3 rounded hover:bg-green-700">Adicionar ao Carrinho</button>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  )
}

export async function getServerSideProps({ params }) {
  // Simulação de busca de produto
  const products = [
    { id: 1, name: 'Box Nacional Básico', price: 89.90 },
    { id: 2, name: 'Box Internacional Premium', price: 149.90 },
    { id: 3, name: 'Box Seleções', price: 119.90 },
  ]
  const product = products.find(p => p.id == params.id)
  return { props: { product } }
}