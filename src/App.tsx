import { useState } from 'react'
import { Header } from './components/Header'
import { HeroSection } from './components/HeroSection'
import { TrustStripAndArchitecture } from './components/TrustStripAndArchitecture'
import { ProductMatrixSection } from './components/ProductMatrixSection'
import { InteractiveArchitectureLab, type LabTabId } from './components/InteractiveArchitectureLab'
import { ComparisonAndFlywheelSection } from './components/ComparisonAndFlywheelSection'
import { TrustAndIndustriesSection } from './components/TrustAndIndustriesSection'
import { AboutAndContactSection } from './components/AboutAndContactSection'
import { FooterAndViModal } from './components/FooterAndViModal'
import type { LogoVariant } from './components/OrivexLogo'

export function App() {
  const [logoVariant, setLogoVariant] = useState<LogoVariant>('v2')
  const [selectedProductId, setSelectedProductId] = useState<string>('core-os')
  const [activeLabTab, setActiveLabTab] = useState<LabTabId>('voice')
  const [preselectedFormProduct, setPreselectedFormProduct] = useState<string | null>(null)
  const [viModalOpen, setViModalOpen] = useState(false)

  const scrollToElement = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const handleJumpToContact = (productId?: string) => {
    if (productId) {
      setPreselectedFormProduct(productId)
    }
    scrollToElement('demo-request')
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#070B14]">
      <Header
        logoVariant={logoVariant}
        onSelectProduct={(id) => setSelectedProductId(id)}
        onOpenLabTab={(tab) => setActiveLabTab(tab)}
      />

      <main className="flex-1">
        <HeroSection
          onJumpToVoiceDemo={() => {
            setActiveLabTab('voice')
            scrollToElement('interactive-demos')
          }}
          onJumpToContact={() => handleJumpToContact()}
        />

        <TrustStripAndArchitecture />

        <ProductMatrixSection
          selectedProductId={selectedProductId}
          onSelectProduct={setSelectedProductId}
          onOpenLabTab={(tab) => setActiveLabTab(tab)}
          onJumpToContact={(id) => handleJumpToContact(id)}
        />

        <InteractiveArchitectureLab
          activeTab={activeLabTab}
          onChangeTab={setActiveLabTab}
        />

        <ComparisonAndFlywheelSection />

        <TrustAndIndustriesSection onJumpToContact={() => handleJumpToContact()} />

        <AboutAndContactSection
          preselectedProductId={preselectedFormProduct}
          onReturnToDemos={() => scrollToElement('interactive-demos')}
        />
      </main>

      <FooterAndViModal
        logoVariant={logoVariant}
        onChangeLogoVariant={setLogoVariant}
        viModalOpen={viModalOpen}
        onSetViModalOpen={setViModalOpen}
        onSelectProduct={(id) => setSelectedProductId(id)}
      />
    </div>
  )
}

export default App
