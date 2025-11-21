
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SolutionsSection from './components/SolutionsSection';
import IntegrationsSection from './components/IntegrationsSection';
import PricingSection from './components/PricingSection';
import FooterSection from './components/FooterSection';
import TestimonialsSection from './components/TestimonialsSection';
import FadeInSection from './components/FadeInSection';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-dot-pattern font-sans text-slate-900 overflow-x-hidden">
      <Navbar />
      <main className="w-full flex flex-col gap-0 md:gap-10">
        <FadeInSection>
          <Hero />
        </FadeInSection>
        <FadeInSection>
          <SolutionsSection />
        </FadeInSection>
        <FadeInSection>
          <IntegrationsSection />
        </FadeInSection>
        <FadeInSection>
          <TestimonialsSection />
        </FadeInSection>
        <FadeInSection>
          <PricingSection />
        </FadeInSection>
      </main>
      <FadeInSection>
        <FooterSection />
      </FadeInSection>
    </div>
  );
};

export default App;
