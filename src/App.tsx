import { useEffect, useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import VideoSection from './components/VideoSection'
import Features from './components/Features'
import Screenshots from './components/Screenshots'
// import TechStack from './components/TechStack'
import Footer from './components/Footer'
import LegalPage, { type LegalDoc } from './pages/LegalPage'
import SupportPage, { type SupportPageType } from './pages/SupportPage'
import './App.css'

type AppView =
  | { kind: 'home' }
  | { kind: 'legal'; doc: LegalDoc }
  | { kind: 'support'; page: SupportPageType }

function pathToView(pathname: string): AppView {
  if (pathname === '/terms' || pathname === '/terms/') {
    return { kind: 'legal', doc: 'terms' }
  }
  if (pathname === '/privacy' || pathname === '/privacy/') {
    return { kind: 'legal', doc: 'privacy' }
  }
  if (pathname === '/help' || pathname === '/help/') {
    return { kind: 'support', page: 'help' }
  }
  if (pathname === '/faq' || pathname === '/faq/') {
    return { kind: 'support', page: 'faq' }
  }
  return { kind: 'home' }
}

function App() {
  const [view, setView] = useState<AppView>(() =>
    pathToView(window.location.pathname)
  )

  useEffect(() => {
    const onPopState = () => {
      setView(pathToView(window.location.pathname))
    }
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  const navigateHome = () => {
    window.history.pushState({}, '', '/')
    setView({ kind: 'home' })
    window.scrollTo(0, 0)
  }

  const navigateLegal = (doc: LegalDoc) => {
    const path = doc === 'terms' ? '/terms' : '/privacy'
    window.history.pushState({}, '', path)
    setView({ kind: 'legal', doc })
  }

  const navigateSupport = (page: SupportPageType) => {
    const path = page === 'help' ? '/help' : '/faq'
    window.history.pushState({}, '', path)
    setView({ kind: 'support', page })
  }

  if (view.kind === 'legal') {
    return (
      <LegalPage
        doc={view.doc}
        onNavigateHome={navigateHome}
        onNavigate={navigateLegal}
      />
    )
  }

  if (view.kind === 'support') {
    return (
      <SupportPage
        page={view.page}
        onNavigateHome={navigateHome}
        onNavigate={navigateSupport}
      />
    )
  }

  return (
    <div className="app">
      <Header />
      <main>
        <Hero />
        <VideoSection />
        <Features />
        <Screenshots />
        {/* <TechStack /> */}
      </main>
      <Footer
        onNavigateLegal={navigateLegal}
        onNavigateSupport={navigateSupport}
      />
    </div>
  )
}

export default App
