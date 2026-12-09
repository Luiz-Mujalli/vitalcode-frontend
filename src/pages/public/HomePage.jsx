// =====================================================================================
// Imports

import { useRef } from 'react';

import useScrollReveal from '../../hooks/useScrollReveal';

import HeroSection from '../../components/landing/HeroSection';
import AboutSection from '../../components/landing/AboutSection';
import HowItWorksSection from '../../components/landing/HowItWorksSection';
import BenefitsSection from '../../components/landing/BenefitsSection';
import CallToActionSection from '../../components/landing/CallToActionSection';

// =====================================================================================
// Main Component

function HomePage() {

    // Scroll Reveal Reference

    const containerRef = useRef(null);

    useScrollReveal(containerRef);

    // Render

    return (

        <div ref={containerRef}>

            <HeroSection />

            <AboutSection />

            <HowItWorksSection />

            <BenefitsSection />

            <CallToActionSection />

        </div>

    );

}

// =====================================================================================
// Export

export default HomePage;