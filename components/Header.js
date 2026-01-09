import Link from 'next/link'
import { FaShoppingCart } from 'react-icons/fa'

export default function Header() {
  return (
    <header className="bg-green-600 text-white p-4">
      <div className="container mx-auto flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold">GalBox</Link>
        <nav className="space-x-4">
          <Link href="/loja">Loja</Link>
          <Link href="/boxes">Boxes</Link>
          <Link href="/como-funciona">Como Funciona</Link>
          <Link href="/avaliacoes">Avaliações</Link>
          <Link href="/minha-conta">Minha Conta</Link>
        </nav>
        <Link href="/carrinho" className="text-2xl">
          <FaShoppingCart />
        </Link>
      </div>
    </header>
  )
}