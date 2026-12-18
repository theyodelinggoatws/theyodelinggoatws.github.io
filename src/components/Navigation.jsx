import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import logo from '../assets/images/logo.png'

function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/events', label: 'Events' },
    { path: '/venue', label: 'About' },
    { path: '/gallery', label: 'Gallery' },
    { path: '/contact', label: 'Contact' },
    { path: '/memorial', label: 'Memorial' },
  ]

  // Close the mobile menu whenever the route changes
  useEffect(() => {
    setIsOpen(false)
  }, [location.pathname])

  // Over the home page video the bar is transparent, so use light text there
  const isTransparent = !scrolled && !isOpen && location.pathname === '/'

  const isActive = (path) => {
    if (path === '/') {
      return location.pathname === '/'
    }
    return location.pathname.startsWith(path)
  }

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isTransparent
        ? 'bg-transparent'
        : 'bg-rustic-200 backdrop-blur-sm shadow-lg'
    }`}>
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link 
            to="/" 
            className={`flex items-center gap-2 transition-colors ${
              isTransparent ? 'text-white drop-shadow-md hover:text-rustic-100' : 'text-rustic-800 hover:text-terracotta-700'
            }`}
          >
            <img src={logo} alt="" width="32" height="32" className="w-8 h-8 object-contain" />
            <span className="font-display font-bold text-xl md:text-2xl">The Yodeling Goat</span>
          </Link>
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                aria-current={isActive(link.path) ? 'page' : undefined}
                className={`px-4 py-2 rounded-lg font-serif text-sm md:text-base transition-all duration-300 ${
                  isActive(link.path)
                    ? 'bg-burnt-10 text-white'
                    : isTransparent
                      ? 'text-white/90 drop-shadow-md hover:bg-white/15 hover:text-white'
                      : 'text-rustic-700 hover:bg-rustic-100 hover:text-terracotta-700'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className={`md:hidden transition-colors ${
              isTransparent ? 'text-white drop-shadow-md' : 'text-rustic-800 hover:text-terracotta-700'
            }`}
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div id="mobile-menu" className="md:hidden pb-4 animate-fade-in-up">
            <div className="flex flex-col gap-2 mt-2">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  aria-current={isActive(link.path) ? 'page' : undefined}
                  className={`px-4 py-3 rounded-lg font-serif transition-all duration-300 ${
                    isActive(link.path)
                      ? 'bg-burnt-10 text-white'
                      : 'text-rustic-700 hover:bg-rustic-100 hover:text-terracotta-700'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

export default Navigation

