// =====================================================================================
// Imports

import { useState } from 'react';

import {
    ArrowRight,
    ChevronLeft,
    ChevronRight
} from 'lucide-react';

import Button from '../ui/Button';
import Card from '../ui/Card';

import badgeImage from '../../assets/images/badge-vitalcode.webp';
import scanImage from '../../assets/images/scan-vitalcode.webp';
import emergencyImage from '../../assets/images/emergency-vitalcode.webp';

// =====================================================================================
// Section Data

const steps = [
    {
        number: '01',
        title: 'Crachá com QR Code',
        description:
            'Cada colaborador possui um crachá inteligente com QR Code único.',
        image: badgeImage
    },
    {
        number: '02',
        title: 'Leitura instantânea',
        description:
            'Em caso de emergência, basta realizar a leitura do QR Code com a câmera do celular.',
        image: scanImage
    },
    {
        number: '03',
        title: 'Informações na hora',
        description:
            'Acesso às informações essenciais de saúde disponibilizadas para emergências.',
        image: emergencyImage
    }
];

// =====================================================================================
// Step Card Component

function StepCard({ step }) {
    return (
        <Card className="flex h-full min-w-0 flex-col">

            <span className="mb-4 flex size-9 items-center justify-center rounded-full bg-brand-teal text-sm font-bold text-white">
                {step.number}
            </span>

            <h3 className="font-bold">
                {step.title}
            </h3>

            <p className="mt-2 mb-5 text-sm leading-relaxed text-muted">
                {step.description}
            </p>

            <div
                className="mt-auto aspect-3/4 rounded-xl bg-background bg-cover bg-center"
                style={{
                    backgroundImage:
                        `url(${step.image})`
                }}
            />

        </Card>
    );
}

// =====================================================================================
// Main Component

function HowItWorksSection() {

    // States

    const [activeStep, setActiveStep] = useState(0);

    // Carousel Handlers

    function handlePrevious() {
        setActiveStep((previous) =>
            (previous - 1 + steps.length) % steps.length
        );
    }

    function handleNext() {
        setActiveStep((previous) =>
            (previous + 1) % steps.length
        );
    }

    return (
        <section
            id="como-funciona"
            className="scroll-mt-28 bg-surface pt-16 pb-8 lg:pt-20"
        >
            <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 lg:grid-cols-[1fr_2fr]">

                {/* Introduction */}

                <div className="vc-reveal">
                    <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-muted">
                        Como funciona
                    </p>

                    <h2 className="text-3xl font-extrabold sm:text-4xl">
                        Simples, rápido
                        <br />
                        e <span className="text-brand-teal">eficiente.</span>
                    </h2>

                    <p className="mt-5 leading-relaxed text-muted">
                        Em uma situação de emergência, basta
                        aproximar a câmera do celular do <strong>QR Code </strong>
                        do crachá para consultar as informações
                        essenciais disponibilizadas pelo sistema.
                    </p>

                    {/* Action */}

                    <Button
                        to="/register/company"
                        variant="secondary"
                        className="mt-8 bg-white! hover:bg-background! active:bg-border! transition-colors duration-200"
                    >
                        Conheça a solução
                        <ArrowRight size={18} />
                    </Button>

                </div>

                {/* Desktop Steps */}

                <div className="hidden min-w-0 gap-4 min-[1000px]:grid min-[1000px]:grid-cols-3 vc-reveal">

                    {steps.map((step) => (
                        <StepCard
                            key={step.number}
                            step={step}
                        />
                    ))}

                </div>

                {/* Mobile Steps Carousel */}

                <div className="mx-auto w-full max-w-sm min-[1000px]:hidden vc-reveal">

                    {/* Active Step */}

                    <div
                        aria-live="polite"
                        aria-atomic="true"
                    >
                        <div
                            key={activeStep}
                            className="vc-fade-in"
                        >
                            <StepCard step={steps[activeStep]} />
                        </div>
                    </div>

                    {/* Carousel Navigation */}

                    <div className="mt-6 flex items-center justify-between">

                        {/* Previous Button */}

                        <button
                            type="button"
                            onClick={handlePrevious}
                            aria-label="Etapa anterior"
                            className="flex size-11 shrink-0 items-center justify-center rounded-full border border-border bg-surface text-brand-navy transition-colors hover:border-brand-teal hover:text-brand-teal focus-visible:outline-2 focus-visible:outline-brand-teal"
                        >
                            <ChevronLeft size={22} />
                        </button>

                        {/* Carousel Indicators */}

                        <div className="flex flex-col items-center gap-2">

                            <span className="text-xs font-medium text-muted">
                                {activeStep + 1} / {steps.length}
                            </span>

                            <div className="flex items-center gap-1">

                                {steps.map((step, index) => (
                                    <button
                                        key={step.number}
                                        type="button"
                                        onClick={() => setActiveStep(index)}
                                        aria-label={`Exibir etapa ${index + 1}`}
                                        aria-current={
                                            activeStep === index
                                                ? 'true'
                                                : undefined
                                        }
                                        className="flex size-7 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-brand-teal"
                                    >
                                        <span
                                            className={`size-2.5 rounded-full transition-colors ${activeStep === index
                                                ? 'bg-brand-teal'
                                                : 'bg-border'
                                                }`}
                                        />
                                    </button>
                                ))}

                            </div>

                        </div>

                        {/* Next Button */}

                        <button
                            type="button"
                            onClick={handleNext}
                            aria-label="Próxima etapa"
                            className="flex size-11 shrink-0 items-center justify-center rounded-full border border-border bg-surface text-brand-navy transition-colors hover:border-brand-teal hover:text-brand-teal focus-visible:outline-2 focus-visible:outline-brand-teal"
                        >
                            <ChevronRight size={22} />
                        </button>

                    </div>

                </div>

            </div>

        </section>
    );
}

// =====================================================================================
// Export

export default HowItWorksSection;