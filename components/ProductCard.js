import Link from 'next/link'

export default function ProductCard({ product }) {
  return (
    <div className="bg-white shadow-lg rounded-lg overflow-hidden">
      <div className="w-full h-48 bg-gradient-to-br from-green-400 to-blue-600 flex items-center justify-center text-white text-4xl font-bold">
        BOX
      </div>
      {product.badge && <span className="bg-red-500 text-white px-2 py-1 text-sm">{product.badge}</span>}
      <div className="p-4">
        <h3 className="text-xl font-semibold mb-2">{product.name}</h3>
        <p className="text-gray-600 mb-4">Categoria: {product.category}</p>
        <p className="text-2xl font-bold text-green-600 mb-4">R$ {product.price.toFixed(2)}</p>
        <Link href={`/produto/${product.id}`} className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">Ver Detalhes</Link>
      </div>
    </div>
  )
}