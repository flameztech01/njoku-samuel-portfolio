import React, { useState, useEffect } from 'react'
import { FiMessageSquare, FiX, FiMenu } from 'react-icons/fi'

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [activeLink, setActiveLink] = useState('home')

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? 'hidden' : 'unset'
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isMobileMenuOpen])

  const navLinks = [
    { id: 'home', label: 'Home', href: '#home' },
    { id: 'about', label: 'About', href: '#about' },
    { id: 'services', label: 'Services', href: '#services' },
    { id: 'portfolio', label: 'Portfolio', href: '#portfolio' },
    { id: 'contact', label: 'Contact', href: '#contact' },
  ]

  return (
    <>
      {/* Backdrop for mobile menu */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/75 backdrop-blur-sm z-40 md:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
          isScrolled
            ? 'bg-slate-950/90 backdrop-blur-md py-2 border-slate-800 shadow-lg shadow-black/40'
            : 'bg-transparent py-4 border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <div className="flex-shrink-0">
              <a
                href="#home"
                className="group flex items-center gap-2.5"
                onClick={() => setActiveLink('home')}
              >
                <div
                  className={`relative flex items-center justify-center rounded-[3px] bg-orange-500 transition-all duration-300 ${
                    isScrolled ? 'w-9 h-9' : 'w-10 h-10'
                  } group-hover:bg-orange-400`}
                >
                  {/* subtle inner border for crispness */}
                  <span className="absolute inset-[3px] rounded-[2px] border border-slate-950/20" />
                  <span className="relative text-sm font-bold tracking-tight text-slate-950">
                    NS
                  </span>
                </div>
                <span className="hidden sm:block text-sm font-semibold uppercase tracking-[0.18em] text-slate-300 transition-colors duration-300 group-hover:text-orange-400">
                  Njoku Samuel
                </span>
              </a>
            </div>

            {/* Desktop Navigation Links */}
            <div className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  className={`group relative px-3.5 py-2 rounded-[3px] text-sm font-medium tracking-wide transition-colors duration-200 ${
                    activeLink === link.id
                      ? 'text-white bg-slate-800/60'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800/40'
                  }`}
                  onClick={() => setActiveLink(link.id)}
                >
                  <span className="relative z-10">{link.label}</span>

                  {/* Animated underline */}
                  <span
                    className={`absolute bottom-0 left-2 right-2 h-[2px] bg-orange-500 origin-left transition-transform duration-300 ${
                      activeLink === link.id
                        ? 'scale-x-100'
                        : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </a>
              ))}
            </div>

            {/* CTA Button */}
            <div className="hidden md:block">
              <a
                href="#contact"
                onClick={() => setActiveLink('contact')}
                className="group inline-flex items-center gap-2 rounded-[3px] bg-orange-500 px-4 py-2.5 text-sm font-semibold text-slate-950 transition-colors duration-200 hover:bg-orange-400 active:bg-orange-600"
              >
                <FiMessageSquare className="h-4 w-4" />
                <span className="tracking-wide">Send Message</span>
              </a>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                type="button"
                className="flex h-10 w-10 items-center justify-center rounded-[3px] border border-slate-700 bg-slate-900 text-slate-300 transition-colors duration-200 hover:border-orange-500 hover:text-orange-400"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                aria-label="Toggle menu"
              >
                {isMobileMenuOpen ? (
                  <FiX className="h-5 w-5" />
                ) : (
                  <FiMenu className="h-5 w-5" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className={`md:hidden absolute top-full left-0 right-0 overflow-hidden transition-all duration-300 ease-in-out ${
            isMobileMenuOpen
              ? 'max-h-[85vh] opacity-100 translate-y-0'
              : 'max-h-0 opacity-0 -translate-y-2 pointer-events-none'
          }`}
        >
          <div className="border-t border-slate-800 bg-slate-950/98 backdrop-blur-lg shadow-2xl shadow-black/60">
            <div className="max-h-[85vh] overflow-y-auto px-5 pt-4 pb-6 space-y-1">
              {navLinks.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  className={`block rounded-[3px] border-l-2 px-4 py-3.5 text-base font-medium transition-colors duration-200 ${
                    activeLink === link.id
                      ? 'border-orange-500 bg-orange-500/10 text-orange-400'
                      : 'border-transparent text-slate-400 hover:bg-slate-900 hover:text-white'
                  }`}
                  onClick={() => {
                    setActiveLink(link.id)
                    setIsMobileMenuOpen(false)
                  }}
                >
                  {link.label}
                </a>
              ))}

              {/* Mobile CTA Button */}
              <div className="pt-4 mt-2 border-t border-slate-800">
                <a
                  href="#contact"
                  className="flex items-center justify-center gap-2 rounded-[3px] bg-orange-500 px-6 py-3.5 text-base font-semibold text-slate-950 transition-colors duration-200 hover:bg-orange-400 active:bg-orange-600"
                  onClick={() => {
                    setActiveLink('contact')
                    setIsMobileMenuOpen(false)
                  }}
                >
                  <FiMessageSquare className="h-4 w-4" />
                  <span>Start Conversation</span>
                </a>
              </div>

              {/* Contact info in mobile menu */}
              <div className="px-4 pt-4 mt-4 border-t border-slate-800">
                <div className="space-y-3">
                  <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                    Direct Contact
                  </p>
                  <a
                    href="tel:08058586759"
                    className="block text-sm text-slate-400 transition-colors duration-200 hover:text-orange-400"
                  >
                    0805 858 6759
                  </a>
                  <a
                    href="mailto:njokusamuel2005@gmail.com"
                    className="block break-all text-sm text-slate-400 transition-colors duration-200 hover:text-orange-400"
                  >
                    njokusamuel2005@gmail.com
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Global smooth scrolling */}
      <style>{`
        html {
          scroll-behavior: smooth;
        }
      `}</style>
    </>
  )
}

export default Navbar