import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { CatalogueSection } from './components/CatalogueSection';
import { ServicesSection } from './components/ServicesSection';
import { ContactAndFooter } from './components/ContactAndFooter';

export function App() {
  return (
    <div>
      <Header />
      <main>
        <Hero />
        <CatalogueSection />
        <ServicesSection />
        <ContactAndFooter />
      </main>
    </div>
  );
}

export default App;
