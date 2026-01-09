import Head from 'next/head'
import Header from '../components/Header'
import HeroCarousel from '../components/HeroCarousel'
import Collections from '../components/Collections'
import HowItWorks from '../components/HowItWorks'
import ChooseYourBox from '../components/ChooseYourBox'
import BoxWithFriends from '../components/BoxWithFriends'
import ProductCatalog from '../components/ProductCatalog'
import Footer from '../components/Footer'

export default function Home() {
  return (
    <div>
      <Head>
        <title>GalBox - Boxes Surpresa de Camisas de Futebol</title>
        <meta name="description" content="Descubra a emoção de receber camisas de futebol surpresa em nossos boxes temáticos." />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <Header />
      <HeroCarousel />
      <Collections />
      <HowItWorks />
      <ChooseYourBox />
      <BoxWithFriends />
      <ProductCatalog />
      <Footer />
    </div>
  )
}