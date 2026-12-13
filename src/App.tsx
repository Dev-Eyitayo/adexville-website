import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { CatalogueSection } from './components/CatalogueSection';
import { ServicesSection } from './components/ServicesSection';
import { ContactSection, SiteFooter } from './components/ContactAndFooter';

export function App() {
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
    </>
  );
}

export default App;
