import Header from './components/Header';
import Hero from './components/Hero';
import Categories from './components/Categories';
import ProfessionShowcase from './components/ProfessionShowcase';
import Features from './components/Features';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <Categories />
      <ProfessionShowcase />
      <Features />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
