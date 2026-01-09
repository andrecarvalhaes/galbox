import Header from '../components/Header'
import Footer from '../components/Footer'

export default function MinhaConta() {
  return (
    <div>
      <Header />
      <div className="container mx-auto py-16">
        <h1 className="text-3xl font-bold mb-8">Minha Conta</h1>
        {/* Histórico de pedidos, endereços, etc. */}
        <p>Histórico de pedidos...</p>
      </div>
      <Footer />
    </div>
  )
}