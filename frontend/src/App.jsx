import React from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import HowItWorksSection from './components/HowItworks';
import ImpactSection from './components/ImpactSection';
import TestimonialsSection from './components/Testimonials';
import CTASection from './components/CTA';
import Footer from './components/Footer';

function App() {
  return (
    <div className="overflow-x-hidden"> {/* This is the div you're asking about */}
      <Header />
      <main>
        <HeroSection />
        <HowItWorksSection />
        <ImpactSection />
        <TestimonialsSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
export default App;