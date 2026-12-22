import { MotionConfig } from 'framer-motion';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { CatalogueSection } from './components/CatalogueSection';
import { ServicesSection } from './components/ServicesSection';
import { ContactSection, SiteFooter } from './components/ContactAndFooter';
import { getWhatsAppUrl } from './data/adexvilleData';

export function App() {
  const whatsappUrl = getWhatsAppUrl(
    'Hello Adexville Agricultural Services, I would like to make an enquiry.'
  );

  return (
    <MotionConfig reducedMotion="user">
      <Header />
      <main id="main-content">
        <Hero />
        <CatalogueSection />
        <ServicesSection />
        <ContactSection />
      </main>
      <SiteFooter />
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Adexville Agricultural Services on WhatsApp"
        className="fixed right-4 bottom-4 z-45 inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#168c44] text-2xl text-white shadow-[0_6px_20px_rgba(5,52,10,0.28)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#117337] hover:shadow-[0_10px_24px_rgba(5,52,10,0.34)] active:scale-95 sm:right-7 sm:bottom-7 sm:h-14 sm:w-14 sm:text-[1.75rem]"
      >
        <i className="fa-brands fa-whatsapp" aria-hidden="true" />
      </a>
    </MotionConfig>
  );
}

export default App;
