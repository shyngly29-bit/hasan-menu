import { lazy, Suspense, useEffect, useState } from 'react'
import { StoreProvider } from './lib/store'
import Header from './components/Header'
import Hero from './components/Hero'
import MenuSection from './components/MenuSection'
import ProductBottomSheet from './components/ProductBottomSheet'
import Cart from './components/Cart'
import CartBar from './components/CartBar'
import SearchOverlay from './components/SearchOverlay'

const QRGenerator = lazy(() => import('./components/QRGenerator'))

const useHashRoute = () => {
  const [hash, setHash] = useState(window.location.hash)
  useEffect(() => {
    const on = () => setHash(window.location.hash)
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  return hash
}

export default function App() {
  const hash = useHashRoute()
  if (hash.startsWith('#/qr')) {
    return (
      <Suspense fallback={null}>
        <QRGenerator />
      </Suspense>
    )
  }
  return (
    <StoreProvider>
      <Header />
      <main>
        <Hero />
        <MenuSection />
      </main>
      <footer className="px-5 pt-6 pb-32 text-center text-xs text-muted">Hasan Family Cafe · ₸</footer>
      <CartBar />
      <ProductBottomSheet />
      <Cart />
      <SearchOverlay />
    </StoreProvider>
  )
}
