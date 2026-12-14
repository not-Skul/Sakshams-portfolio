import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ImpactMetrics from './components/ImpactMetrics';
import FreelanceServices from './components/FreelanceServices';
import FreelanceClients from './components/FreelanceClients';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Credentials from './components/Credentials';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  const [selectedService, setSelectedService] = useState<string | undefined>(undefined);

  return (
    <div className="min-h-screen bg-[#060913] text-slate-100">
      <Header />
      <main>
        <Hero />
        <ImpactMetrics />
        <FreelanceServices onSelectService={(title) => setSelectedService(title)} />
        <FreelanceClients />
        <Experience />
        <Projects />
        <Skills />
        <Credentials />
        <Contact preselectedService={selectedService} />
      </main>
      <Footer />
    </div>
  );
}

export default App;
