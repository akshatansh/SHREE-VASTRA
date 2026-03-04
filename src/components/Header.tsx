import { Menu, X, ShoppingBag, Phone } from 'lucide-react';
import { useState } from 'react';
import logo from '../assets/shreevastra-logo.png';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white shadow-md">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center space-x-3">
            <img
              src={logo}
              alt="Shreevastra Private Limited"
              className="h-16 w-auto"
            />
          </div>

          <nav className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => scrollToSection('home')}
              className="text-gray-700 hover:text-orange-600 transition-colors font-medium"
            >
              Home
            </button>
            <button
              onClick={() => scrollToSection('men')}
              className="text-gray-700 hover:text-orange-600 transition-colors font-medium"
            >
              Men
            </button>
            <button
              onClick={() => scrollToSection('women')}
              className="text-gray-700 hover:text-orange-600 transition-colors font-medium"
            >
              Women
            </button>
            <button
              onClick={() => scrollToSection('kids')}
              className="text-gray-700 hover:text-orange-600 transition-colors font-medium"
            >
              Kids
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="text-gray-700 hover:text-orange-600 transition-colors font-medium"
            >
              Contact
            </button>
          </nav>

          <div className="hidden md:flex items-center space-x-4">
            <a href="tel:+917321009632" className="flex items-center space-x-2 text-gray-700 hover:text-orange-600 transition-colors">
              <Phone className="w-4 h-4" />
              <span className="text-sm">+91 73210 09632</span>
            </a>
            <button className="bg-orange-600 text-white px-6 py-2 rounded-full hover:bg-orange-700 transition-colors flex items-center space-x-2">
              <ShoppingBag className="w-4 h-4" />
              <span>Shop Now</span>
            </button>
          </div>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-gray-700 hover:text-orange-600"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden py-4 border-t">
            <nav className="flex flex-col space-y-4">
              <button
                onClick={() => scrollToSection('home')}
                className="text-gray-700 hover:text-orange-600 transition-colors font-medium text-left"
              >
                Home
              </button>
              <button
                onClick={() => scrollToSection('men')}
                className="text-gray-700 hover:text-orange-600 transition-colors font-medium text-left"
              >
                Men
              </button>
              <button
                onClick={() => scrollToSection('women')}
                className="text-gray-700 hover:text-orange-600 transition-colors font-medium text-left"
              >
                Women
              </button>
              <button
                onClick={() => scrollToSection('kids')}
                className="text-gray-700 hover:text-orange-600 transition-colors font-medium text-left"
              >
                Kids
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="text-gray-700 hover:text-orange-600 transition-colors font-medium text-left"
              >
                Contact
              </button>
              <a href="tel:+917321009632" className="flex items-center space-x-2 text-gray-700 hover:text-orange-600 transition-colors">
                <Phone className="w-4 h-4" />
                <span className="text-sm">+91 73210 09632</span>
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
