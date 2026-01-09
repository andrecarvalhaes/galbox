import ProductCard from './ProductCard'

const products = [
  { id: 1, name: 'Box Nacional Básico', price: 89.90, category: 'Nacional', badge: 'Mais Vendido' },
  { id: 2, name: 'Box Internacional Premium', price: 149.90, category: 'Internacional', badge: 'Premium' },
  { id: 3, name: 'Box Seleções', price: 119.90, category: 'Seleções', badge: 'Edição Limitada' },
]

export default function ProductCatalog() {
  return (
    <section id="catalogo" className="py-16">
      <div className="container mx-auto">
        <h2 className="text-3xl font-bold text-center mb-8">Nossos Boxes</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {products.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  )
}