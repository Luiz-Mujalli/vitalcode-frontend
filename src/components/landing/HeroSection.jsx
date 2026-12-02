// =====================================================================================
// Imports

import {
    ArrowRight,
    ShieldCheck,
    LockKeyhole,
    Users
} from 'lucide-react';

import Button from '../ui/Button';

import heroImage from '../../assets/images/hero-vitalcode.webp';

// =====================================================================================
// Main Component

function HeroSection() {
    return (
        <section className="relative isolate overflow-hidden bg-white lg:-mt-36 lg:pt-36">

            {/* Desktop Hero Image */}

            <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[52%] min-[1500px]:block">

                <img
                    src={heroImage}
                    alt="Crachá VitalCode e perfil clínico emergencial"
                    className="h-full w-full object-cover object-right"
                    style={{
                        maskImage:
                            'linear-gradient(to right, transparent, black 20%)'
                    }}
                />

            </div>

            {/* Decorative Background */}

            <svg
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 left-0 h-auto w-[220px] sm:w-[280px] lg:w-[360px]"
                viewBox="0 0 400 450"
                fill="none"
            >
                <defs>

                    <linearGradient
                        id="hero-wave-gradient"
                        x1="0"
                        y1="0"
                        x2="400"
                        y2="450"
                        gradientUnits="userSpaceOnUse"
                    >
                        <stop
                            offset="0%"
                            stopColor="var(--color-brand-accent)"
                            stopOpacity="0.12"
                        />

                        <stop
                            offset="100%"
                            stopColor="var(--color-brand-accent)"
                            stopOpacity="0.02"
                        />

                    </linearGradient>

                </defs>

                {/* First Layer */}

                <path
                    d="M0 0 C180 100 310 290 400 450 H0 Z"
                    fill="url(#hero-wave-gradient)"
                />

                {/* Second Layer */}

                <path
                    d="M0 95 C140 185 245 340 310 450 H0 Z"
                    fill="var(--color-brand-accent)"
                    fillOpacity="0.045"
                />

                {/* Third Layer */}

                <path
                    d="M0 195 C100 265 170 370 220 450 H0 Z"
                    fill="var(--color-brand-accent)"
                    fillOpacity="0.035"
                />

            </svg>

            {/* Content Container */}

            <div className="relative mx-auto flex max-w-[1440px] flex-col justify-center px-6 py-12 sm:min-h-[580px] sm:py-16 lg:px-12 lg:py-20">

                {/* Content */}

                <div className="relative z-10 mx-auto w-full max-w-3xl text-center min-[1500px]:mx-0 min-[1500px]:w-[55%] min-[1500px]:text-left">

                    <p className="mx-auto mb-6 max-w-md text-xs font-semibold uppercase leading-relaxed tracking-[0.2em] text-muted min-[1500px]:mx-0">
                        Saúde, segurança e tranquilidade
                        para a sua empresa
                    </p>

                    <h1 className="text-[clamp(1.75rem,6.5vw,3rem)] font-extrabold uppercase leading-[1.08] tracking-tight sm:text-5xl lg:text-[clamp(2rem,3.4vw,3.75rem)]">

                        Informações

                        <br />

                        <span className="text-brand-teal">
                            Vitais
                        </span>{' '}

                        em segundos

                    </h1>

                    <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg min-[1500px]:mx-0">

                        Plataforma para gestão e compartilhamento
                        emergencial de dados essenciais de{' '}

                        <span className="font-semibold text-brand-teal">
                            saúde
                        </span>{' '}

                        via crachás inteligentes com{' '}

                        <span className="font-semibold text-brand-teal">
                            QR Code.
                        </span>

                    </p>

                    {/* Actions */}

                    <div className="mt-8 flex flex-col justify-center gap-3 min-[550px]:flex-row min-[1500px]:justify-start">

                        <Button
                            to="/register/company"
                            className="px-4! sm:px-6!"
                        >
                            Cadastrar empresa
                            <ArrowRight size={18} />
                        </Button>

                        <Button
                            to="/register/company"
                            variant="secondary"
                            className="px-4! sm:px-6!"
                        >
                            Conheça a solução
                            <ArrowRight size={18} />
                        </Button>

                    </div>

                    {/* Highlights */}

                    <div className="mx-auto mt-12 grid w-fit grid-cols-1 gap-5 text-left text-sm text-muted sm:w-full sm:grid-cols-3 min-[1650px]:mx-0">

                        <div className="flex items-center gap-3">

                            <LockKeyhole
                                size={30}
                                className="shrink-0 text-brand-teal"
                            />

                            <span>
                                Acesso emergencial simplificado
                            </span>

                        </div>

                        <div className="flex items-center gap-3">

                            <ShieldCheck
                                size={30}
                                className="shrink-0 text-brand-teal"
                            />

                            <span>
                                Segurança e privacidade
                            </span>

                        </div>

                        <div className="flex items-center gap-3">

                            <Users
                                size={30}
                                className="shrink-0 text-brand-teal"
                            />

                            <span>
                                Gestão de colaboradores
                            </span>

                        </div>

                    </div>

                </div>

            </div>

        </section>
    );
}

// =====================================================================================
// Export

export default HeroSection;