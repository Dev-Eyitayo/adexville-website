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
    <>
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
        className="whatsapp-float"
        aria-label="Chat with Adexville Agricultural Services on WhatsApp"
      >
        <i className="fa-brands fa-whatsapp" aria-hidden="true" />
      </a>
    </>
  );
}

export default App;
