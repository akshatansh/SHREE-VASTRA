import { ArrowRight } from 'lucide-react';
import heroMain from '../assets/hero-main.png';

export default function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="pt-20 bg-gradient-to-br from-orange-50 via-pink-50 to-purple-50">
      <div className="container mx-auto px-4 py-16 md:py-24">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight">
              Elegance Meets
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-pink-600">
                Tradition
              </span>
            </h1>
            <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
              Discover the finest collection of traditional and contemporary clothing for the entire family at Shree Vastra Private Limited.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => scrollToSection('men')}
                className="bg-orange-600 text-white px-8 py-4 rounded-full hover:bg-orange-700 transition-all transform hover:scale-105 flex items-center justify-center space-x-2 shadow-lg"
              >
                <span className="font-medium">Explore Collections</span>
                <ArrowRight className="w-5 h-5" />
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="border-2 border-orange-600 text-orange-600 px-8 py-4 rounded-full hover:bg-orange-600 hover:text-white transition-all transform hover:scale-105"
              >
                <span className="font-medium">Contact Us</span>
              </button>
            </div>
            <div className="flex items-center space-x-8 pt-4">
              <div>
                <p className="text-3xl font-bold text-gray-900">500+</p>
                <p className="text-sm text-gray-600">Products</p>
              </div>
              <div className="w-px h-12 bg-gray-300"></div>
              <div>
                <p className="text-3xl font-bold text-gray-900">10K+</p>
                <p className="text-sm text-gray-600">Happy Customers</p>
              </div>
              <div className="w-px h-12 bg-gray-300"></div>
              <div>
                <p className="text-3xl font-bold text-gray-900">15+</p>
                <p className="text-sm text-gray-600">Years</p>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="relative z-10">
              <img
                src={heroMain}
                alt="Shree Vastra featured look"
                className="rounded-3xl shadow-2xl w-full h-[420px] md:h-[500px] object-cover object-top"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 w-64 h-64 bg-gradient-to-br from-orange-400 to-pink-400 rounded-3xl -z-0 opacity-20"></div>
            <div className="absolute -top-6 -right-6 w-48 h-48 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full -z-0 opacity-20"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
