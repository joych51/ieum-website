import { useState, useEffect } from 'react'
import './Header.css'
import logo from '../images/ieum-logo.png'

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header className={`header ${isScrolled ? 'header--scrolled' : ''}`}>
      <div className="header__container">
        <a href="#" className="header__logo">
          <img src={logo} alt="IEUM" className="header__logo-img" />
        </a>

        <nav className={`header__nav ${isMobileMenuOpen ? 'header__nav--open' : ''}`}>
          <a href="#video" className="header__nav-link">Video</a>
          <a href="#features" className="header__nav-link">Features</a>
          <a href="#screenshots" className="header__nav-link">Screenshots</a>
          {/* <a href="#tech" className="header__nav-link">Tech Stack</a> */}
        </nav>

        <button 
          className="header__menu-btn"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Open menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </header>
  )
}

export default Header
