import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import About from './components/About';
import Products from './components/Products';
import WhyUs from './components/WhyUs';
import Certifications from './components/Certifications';
import Markets from './components/Markets';
import ExportProcess from './components/ExportProcess';
import Trust from './components/Trust';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';

export default function App() {
  return (
    <div className="min-h-screen" style={{ background: '#03050e' }}>
      <Navbar />
      <Hero />
      <Stats />
      <About />
      <Products />
      <WhyUs />
      <Certifications />
      <Markets />
      <ExportProcess />
      <Trust />
      <Testimonials />
      <FAQ />
      <Contact />
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
