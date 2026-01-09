import Header from '../components/Header'
import Footer from '../components/Footer'

export default function Checkout() {
  return (
    <div>
      <Header />
      <div className="container mx-auto py-16">
        <h1 className="text-3xl font-bold mb-8">Checkout</h1>
        {/* Formulário de checkout */}
        <p>Formulário de pagamento e endereço...</p>
      </div>
      <Footer />
    </div>
  )
}