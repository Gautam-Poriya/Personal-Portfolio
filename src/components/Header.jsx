import { useState, useEffect } from 'react'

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

  const navItems = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'Contact', href: '#contact' }
  ]

  const scrollToSection = (href) => {
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
    setIsMobileMenuOpen(false)
  }

  return (
    <header className={`fixed top-0 w-full z-50 transition-all duration-500 ${
      isScrolled 
        ? 'bg-gray-900/90 backdrop-blur-md shadow-2xl border-b border-gray-700/50' 
        : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 lg:h-20">
          {/* Logo */}
          <div className="flex-shrink-0">
            {/* <h1 className={`text-xl lg:text-2xl font-bold transition-colors duration-300 ${
              isScrolled ? 'text-gray-800' : 'text-white'
            }`}>
              <span className="gradient-text">Picto</span>
            </h1> */}
          </div>

                     {/* Desktop Navigation */}
           <nav className="hidden md:block">
             <ul className="flex items-center space-x-8">
               {navItems.map((item, index) => (
                 <li key={item.name}>
                   <button
                     onClick={() => scrollToSection(item.href)}
                     className={`px-4 py-2 rounded-full text-sm lg:text-base font-medium transition-all duration-300 hover:scale-105 ${
                       isScrolled 
                         ? 'text-gray-200 hover:text-blue-400 hover:bg-gray-800/50' 
                         : 'text-white hover:text-blue-300 hover:bg-white/10'
                     }`}
                     style={{ animationDelay: `${index * 0.1}s` }}
                   >
                     {item.name}
                   </button>
                 </li>
               ))}
             </ul>
           </nav>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`p-2 rounded-lg transition-all duration-300 ${
                isScrolled 
                  ? 'text-gray-200 hover:text-blue-400 hover:bg-gray-800/50' 
                  : 'text-white hover:text-blue-300 hover:bg-white/10'
              }`}
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isMobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden animate-slide-down">
            <div className={`px-4 py-6 space-y-4 rounded-2xl mt-4 ${
              isScrolled 
                ? 'bg-gray-900/90 backdrop-blur-md shadow-2xl border border-gray-700/50' 
                : 'bg-gray-900/20 backdrop-blur-md border border-gray-700/30'
            }`}>
                             {navItems.map((item, index) => (
                 <button
                   key={item.name}
                   onClick={() => scrollToSection(item.href)}
                   className={`block w-full text-left px-4 py-3 rounded-xl font-medium transition-all duration-300 hover:scale-105 ${
                     isScrolled 
                       ? 'text-gray-200 hover:text-blue-400 hover:bg-gray-800/50' 
                       : 'text-white hover:text-blue-300 hover:bg-white/10'
                   }`}
                   style={{ animationDelay: `${index * 0.1}s` }}
                 >
                   {item.name}
                 </button>
               ))}
            </div>
          </div>
        )}
      </div>
    </header>
  )
}

export default Header 