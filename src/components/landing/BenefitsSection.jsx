// =====================================================================================
// Imports

import { useState } from 'react';

import {
    Timer,
    FileCheck,
    Users,
    ShieldCheck,
    QrCode,
    HeartHandshake,
    ArrowRight,
    ChevronLeft,
    ChevronRight
} from 'lucide-react';

import Button from '../ui/Button';
import Card from '../ui/Card';

// =====================================================================================
// Section Data

const benefits = [
    {
        icon: Timer,
        title: 'Atendimento mais rápido',
        description:
            'Informações essenciais disponíveis para auxiliar equipes de emergência.'
    },
    {
        icon: FileCheck,
        title: 'Apoio à gestão de SST',
        description:
            'Organização das informações relevantes para saúde e segurança.'
    },
    {
        icon: Users,
        title: 'Gestão centralizada',
        description:
            'Cadastro e acompanhamento dos colaboradores em uma única plataforma.'
    },
    {
        icon: ShieldCheck,
        title: 'Mais segurança',
        description:
            'Tecnologia desenvolvida com atenção à proteção das informações.'
    },
    {
        icon: QrCode,
        title: 'Tecnologia acessível',
        description:
            'Leitura do QR Code utilizando a câmera de um celular compatível.'
    },
    {
        icon: HeartHandshake,
        title: 'Cuidado com as pessoas',
        description:
            'Uma solução que coloca a saúde dos colaboradores no centro.'
    }
];

// =====================================================================================
// Benefit Card Component

function BenefitCard({ benefit }) {
    const Icon = benefit.icon;

    return (
        <Card className="h-full text-brand-navy">

            <div className="mb-4 flex size-12 items-center justify-center rounded-full bg-brand-teal/10">

                <Icon
                    size={24}
                    className="text-brand-teal"
                />

            </div>

            <h3 className="font-bold">
                {benefit.title}
            </h3>

            <p className="mt-2 text-sm leading-relaxed text-muted">
                {benefit.description}
            </p>

        </Card>
    );
}

// =====================================================================================
// Main Component

function BenefitsSection() {

    // States

    const [activeBenefit, setActiveBenefit] = useState(0);

    // Carousel Handlers

    function handlePrevious() {
        setActiveBenefit((previous) =>
            (previous - 1 + benefits.length) % benefits.length
        );
    }

    function handleNext() {
        setActiveBenefit((previous) =>
            (previous + 1) % benefits.length
        );
    }

    return (
        <section
            id="vantagens"
            className="relative isolate scroll-mt-28 overflow-hidden bg-brand-gradient-reverse pt-28 pb-20 lg:pt-36"
        >

            {/* Curved Section Transition */}

            <svg
                aria-hidden="true"
                viewBox="0 0 1440 100"
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-x-0 -top-px h-12 w-full fill-surface lg:h-20"
            >
                <path d="M0 0 H1440 V30 Q720 160 0 10 Z" />
            </svg>

            {/* Decorative Background Curves */}

            <svg
                aria-hidden="true"
                viewBox="0 0 600 500"
                preserveAspectRatio="xMinYMax meet"
                className="pointer-events-none absolute bottom-0 left-0 h-[75%] w-[40%] text-brand-accent"
            >

                {/* Translucent Layers */}

                <path
                    d="M0 80 C40 300 200 440 600 500 H0 Z"
                    fill="currentColor"
                    opacity="0.05"
                />

                <path
                    d="M0 160 C60 340 240 460 600 500 H0 Z"
                    fill="currentColor"
                    opacity="0.07"
                />

                <path
                    d="M0 250 C100 400 280 480 600 500 H0 Z"
                    fill="currentColor"
                    opacity="0.08"
                />

                {/* Decorative Lines */}

                <g
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                >

                    <path
                        d="M-20 60 C30 300 210 460 600 500"
                        opacity="0.18"
                    />

                    <path
                        d="M-20 100 C40 320 230 470 600 500"
                        opacity="0.22"
                    />

                    <path
                        d="M-20 145 C50 350 250 480 600 500"
                        opacity="0.26"
                    />

                    <path
                        d="M-20 190 C70 380 270 490 600 500"
                        opacity="0.22"
                    />

                    <path
                        d="M-20 240 C100 410 300 495 600 500"
                        opacity="0.16"
                    />

                </g>

            </svg>

            {/* Bottom Curved Section Transition */}

            <svg
                aria-hidden="true"
                viewBox="0 0 1440 80"
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-x-0 -bottom-px h-10 w-full fill-surface lg:h-16"
            >
                <path d="M0 10 C180 50 400 80 720 80 H1440 V80 H0 Z" />
            </svg>

            {/* Content Container */}

            <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 px-6 text-white lg:grid-cols-[1fr_2fr]">

                {/* Introduction */}

                <div className="vc-reveal">
                    <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-white/80">
                        Vantagens
                    </p>

                    <h2 className="text-3xl font-extrabold sm:text-4xl">
                        Mais proteção,
                        <br />
                        <span className="text-brand-accent">
                            menos riscos.
                        </span>
                    </h2>

                    <p className="mt-5 leading-relaxed text-white/85">
                        A VitalCode oferece uma solução para
                        empresas que valorizam a vida, a segurança
                        e o bem-estar dos seus colaboradores.
                    </p>

                    <Button
                        to="/register/company"
                        variant="secondary"
                        className="mt-8 bg-white! text-brand-navy! transition-colors hover:bg-slate-100! active:bg-slate-200!"
                    >
                        Quero implementar
                        <ArrowRight size={18} />
                    </Button>

                </div>

                {/* Desktop Benefits */}

                <div className="hidden min-w-0 gap-4 min-[1000px]:grid min-[1000px]:grid-cols-2 xl:grid-cols-3 vc-reveal">

                    {benefits.map((benefit) => (
                        <BenefitCard
                            key={benefit.title}
                            benefit={benefit}
                        />
                    ))}

                </div>

                {/* Mobile Benefits Carousel */}

                <div className="mx-auto w-full max-w-sm min-[1000px]:hidden vc-reveal">

                    {/* Active Benefit */}

                    <div
                        aria-live="polite"
                        aria-atomic="true"
                        className="grid"
                    >
                        {benefits.map((benefit, index) => (
                            <div
                                key={benefit.title}
                                aria-hidden={activeBenefit !== index}
                                className={`col-start-1 row-start-1 ${activeBenefit === index
                                    ? 'visible vc-fade-in'
                                    : 'invisible'
                                    }`}
                            >
                                <BenefitCard benefit={benefit} />
                            </div>
                        ))}
                    </div>

                    {/* Carousel Navigation */}

                    <div className="mt-6 flex items-center justify-between">

                        {/* Previous Button */}

                        <button
                            type="button"
                            onClick={handlePrevious}
                            aria-label="Vantagem anterior"
                            className="flex size-11 shrink-0 items-center justify-center rounded-full border border-white/40 bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-brand-accent"
                        >
                            <ChevronLeft size={22} />
                        </button>

                        {/* Carousel Indicators */}

                        <div className="flex flex-col items-center gap-2">

                            <span className="text-xs font-medium text-white/80">
                                {activeBenefit + 1} / {benefits.length}
                            </span>

                            <div className="flex items-center">

                                {benefits.map((benefit, index) => (
                                    <button
                                        key={benefit.title}
                                        type="button"
                                        onClick={() => setActiveBenefit(index)}
                                        aria-label={`Exibir vantagem ${index + 1}`}
                                        aria-current={
                                            activeBenefit === index
                                                ? 'true'
                                                : undefined
                                        }
                                        className="flex size-6 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-brand-accent"
                                    >
                                        <span
                                            className={`size-2.5 rounded-full transition-colors ${activeBenefit === index
                                                ? 'bg-brand-accent'
                                                : 'bg-white/30'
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
                            aria-label="Próxima vantagem"
                            className="flex size-11 shrink-0 items-center justify-center rounded-full border border-white/40 bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-brand-accent"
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

export default BenefitsSection;