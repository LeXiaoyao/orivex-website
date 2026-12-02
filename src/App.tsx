import { useEffect, useState } from 'react'
import { HashRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { Navbar } from './components/Navbar'
import { Footer } from './components/Footer'
import type { LogoVariant } from './components/OrivexLogo'
import { HomePage } from './pages/HomePage'
import { ProductsPage } from './pages/ProductsPage'
import { ProductDetailPage } from './pages/ProductDetailPage'
import { MaasTechPage } from './pages/MaasTechPage'
import { SolutionsPage } from './pages/SolutionsPage'
import { AboutPage } from './pages/AboutPage'
import { ContactPage } from './pages/ContactPage'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
  }, [pathname])
  return null
}

export function App() {
  const [logoVariant, setLogoVariant] = useState<LogoVariant>('v2')
  const [viModalOpen, setViModalOpen] = useState(false)

  return (
    <HashRouter>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col bg-[#04070F]">
        <Navbar logoVariant={logoVariant} />

        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/products" element={<ProductsPage />} />
            <Route path="/products/:slug" element={<ProductDetailPage />} />
            <Route path="/maas" element={<MaasTechPage />} />
            <Route path="/solutions" element={<SolutionsPage />} />
            <Route path="/about" element={<AboutPage onOpenViModal={() => setViModalOpen(true)} />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        <Footer
          logoVariant={logoVariant}
          onChangeLogoVariant={setLogoVariant}
          viModalOpen={viModalOpen}
          onSetViModalOpen={setViModalOpen}
        />
      </div>
    </HashRouter>
  )
}

export default App
