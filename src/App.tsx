import Header from './components/Header'
import Hero from './components/Hero'
import VideoSection from './components/VideoSection'
import Features from './components/Features'
import Screenshots from './components/Screenshots'
import TechStack from './components/TechStack'
import Footer from './components/Footer'
import './App.css'

function App() {
  return (
    <div className="app">
      <Header />
      <main>
        <Hero />
        <VideoSection />
        <Features />
        <Screenshots />
        <TechStack />
      </main>
      <Footer />
    </div>
  )
}

export default App
