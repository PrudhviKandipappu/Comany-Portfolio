import { useState } from 'react';

const NavBar = ({ isScrolled }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ease-in-out ${
      isScrolled ? 'bg-white shadow-md' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 md:h-20">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center transition-colors ${
              isScrolled ? 'bg-gradient-to-br from-purple-500 to-purple-700' : 'bg-white/20 backdrop-blur-sm'
            }`}>
              <span className="text-white font-bold text-sm">C</span> {/* Placeholder; use <img> for real logo */}
            </div>
            <span className={`font-bold text-lg transition-colors ${
              isScrolled ? 'text-gray-700' : 'text-white'
            } hidden sm:block`}>
              COMPANY
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="#who-we-are" className={`font-medium transition-colors ${
              isScrolled ? 'text-gray-600 hover:text-purple-600' : 'text-white/90 hover:text-white'
            }`}>
              About
            </a>
            <a href="#portfolio" className={`font-medium transition-colors ${
              isScrolled ? 'text-gray-600 hover:text-purple-600' : 'text-white/90 hover:text-white'
            }`}>
              Services
            </a>
            <a href="#what-we-do" className={`font-medium transition-colors ${
              isScrolled ? 'text-gray-600 hover:text-purple-600' : 'text-white/90 hover:text-white'
            }`}>
              Why Choose Us
            </a>
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:block">
            <a
              href="#contact"
              className={`px-6 py-2 rounded-lg font-semibold transition-colors inline-flex items-center space-x-1 ${
                isScrolled ? 'bg-emerald-500 text-white hover:bg-emerald-600' : 'bg-white/20 text-white hover:bg-white/30 backdrop-blur-sm'
              }`}
            >
              Get Started
              <span aria-hidden="true">→</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className={`hover:focus:ring-2 rounded transition-colors ${
                isScrolled 
                  ? 'text-gray-600 hover:text-purple-600 focus:ring-purple-500' 
                  : 'text-white/90 hover:text-white focus:ring-white'
              } focus:outline-none`}
              aria-label="Toggle menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className={`md:hidden px-4 py-4 space-y-4 border-t transition-colors ${
            isScrolled ? 'bg-white border-gray-200' : 'bg-white/10 border-white/20 backdrop-blur-sm'
          }`}>
            <a href="#about" className={`block py-2 transition-colors ${
              isScrolled ? 'text-gray-600 hover:text-purple-600' : 'text-white hover:text-white/90'
            }`}>
              About
            </a>
            <a href="#portfolio" className={`block py-2 transition-colors ${
              isScrolled ? 'text-gray-600 hover:text-purple-600' : 'text-white hover:text-white/90'
            }`}>
              Services
            </a>
            <a href="#why-us" className={`block py-2 transition-colors ${
              isScrolled ? 'text-gray-600 hover:text-purple-600' : 'text-white hover:text-white/90'
            }`}>
              Why Choose Us
            </a>
            <a
              href="#get-started"
              className={`block w-full text-center py-3 rounded-lg font-semibold transition-colors ${
                isScrolled ? 'bg-emerald-500 text-white hover:bg-emerald-600' : 'bg-white/20 text-white hover:bg-white/30'
              }`}
            >
              Get Started →
            </a>
          </div>
        )}
      </div>
    </nav>
  );
};

export default NavBar;