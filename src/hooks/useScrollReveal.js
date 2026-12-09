// =====================================================================================
// Imports

import { useEffect } from 'react';

// =====================================================================================
// Scroll Reveal Hook

function useScrollReveal(containerRef) {

    useEffect(() => {

        const container = containerRef.current;

        if (!container) {
            return;
        }

        // =============================================================================
        // Reduced Motion Preference

        const motionPreference = window.matchMedia(
            '(prefers-reduced-motion: reduce)'
        );

        if (
            motionPreference.matches ||
            !('IntersectionObserver' in window)
        ) {
            return;
        }

        // =============================================================================
        // Reveal Elements

        const elements = Array.from(
            container.querySelectorAll('.vc-reveal')
        );

        // =============================================================================
        // Intersection Observer

        const observer = new IntersectionObserver(
            (entries) => {

                entries.forEach((entry) => {

                    if (!entry.isIntersecting) {
                        return;
                    }

                    // Reveal Element

                    entry.target.dataset.revealState = 'visible';

                    // Stop Observing After First Animation

                    observer.unobserve(entry.target);

                });

            },
            {
                threshold: 0,
                rootMargin: '0px 0px -40px 0px'
            }
        );

        // =============================================================================
        // Initialize Elements

        elements.forEach((element) => {

            const rect = element.getBoundingClientRect();

            const isHidden = element.getClientRects().length === 0;

            // Keep Initially Visible Content Accessible

            if (
                !isHidden &&
                (
                    rect.top < window.innerHeight ||
                    element.contains(document.activeElement)
                )
            ) {
                return;
            }

            element.dataset.revealState = 'pending';

            observer.observe(element);

        });

        // =============================================================================
        // Cleanup

        return () => {

            observer.disconnect();

            elements.forEach((element) => {

                delete element.dataset.revealState;

            });

        };

    }, [containerRef]);

}

// =====================================================================================
// Export

export default useScrollReveal;