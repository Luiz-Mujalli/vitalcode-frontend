// =====================================================================================
// Imports

import HeroSection from '../../components/landing/HeroSection';
import AboutSection from '../../components/landing/AboutSection';
import HowItWorksSection from '../../components/landing/HowItWorksSection';
import BenefitsSection from '../../components/landing/BenefitsSection';
import CallToActionSection from '../../components/landing/CallToActionSection';

// =====================================================================================
// Main Component

function HomePage() {
    return (
        <>
            <HeroSection />
            <AboutSection />
            <HowItWorksSection />
            <BenefitsSection />
            <CallToActionSection />
        </>
    );
}

// =====================================================================================
// Export

export default HomePage;