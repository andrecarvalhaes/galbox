import Header from '../components/Header'
import Footer from '../components/Footer'

export default function Carrinho() {
  return (
    <div>
      <Header />
      <div className="container mx-auto py-16">
        <h1 className="text-3xl font-bold mb-8">Carrinho</h1>
        {/* Conteúdo do carrinho */}
        <p>Carrinho vazio ou lista de itens...</p>
      </div>
      <Footer />
    </div>
  )
}