import { AboutSection } from './components/AboutSection';
import { AppsSection } from './components/AppsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { PolicySection } from './components/PolicySection';

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <AppsSection />
        <PolicySection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
