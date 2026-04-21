import NavBar from './components/NavBar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import ServicesSection from './components/ServicesSection';
import BenefitsSection from './components/BenefitsSection';
import GallerySection from './components/GallerySection';
import BookingSection from './components/BookingSection';
import TestimonialsSection from './components/TestimonialsSection';
import ContactSection from './components/ContactSection';
import FooterSection from './components/FooterSection';

const HomePage = () => {
  return (
    <main className="bg-[#0B0B0B] min-h-screen" style={{ fontFamily: "'Inter', sans-serif" }}>
      <NavBar />
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <BenefitsSection />
      <GallerySection />
      <BookingSection />
      <TestimonialsSection />
      <ContactSection />
      <FooterSection />
    </main>
  );
};

export default HomePage;
