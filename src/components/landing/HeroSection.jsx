// =====================================================================================
// Imports

import { ArrowRight, ShieldCheck, LockKeyhole, Users } from 'lucide-react';

import Button from '../ui/Button';

import heroImage from '../../assets/images/hero-vitalcode-container.webp';

// =====================================================================================
// Main Component

function HeroSection() {
    return (
        <section className="relative isolate overflow-hidden bg-white lg:-mt-32 lg:pt-32">

            {/* Decorative Background */}

            <svg
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 left-0 h-auto w-[280px] sm:w-[420px] lg:w-[540px]"
                viewBox="0 0 600 600"
                fill="none"
            >
                <defs>
                    <linearGradient id="hero-wave-gradient" x1="0" y1="0" x2="600" y2="600" gradientUnits="userSpaceOnUse">
                        <stop offset="0%" stopColor="var(--color-brand-accent)" stopOpacity="0.14" />
                        <stop offset="100%" stopColor="var(--color-brand-accent)" stopOpacity="0.025" />
                    </linearGradient>
                </defs>

                {/* First Layer */}
                <path d="M0 0 C220 120 350 420 600 600 H0 Z" fill="url(#hero-wave-gradient)" />

                {/* Second Layer */}
                <path d="M0 140 C180 240 280 480 470 600 H0 Z" fill="var(--color-brand-accent)" fillOpacity="0.055" />

                {/* Third Layer */}
                <path d="M0 280 C120 350 190 510 320 600 H0 Z" fill="var(--color-brand-accent)" fillOpacity="0.045" />
            </svg>

            {/* Right Background Decoration */}

            <div aria-hidden="true" className="pointer-events-none absolute -right-40 -top-24 h-[440px] w-[440px] rounded-full bg-brand-teal/5 sm:h-[600px] sm:w-[600px] lg:-right-48 lg:h-[780px] lg:w-[780px]" />

            {/* Content Container */}

            <div className="relative mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-x-12 gap-y-8 px-5 pb-12 pt-6 sm:px-8 sm:pb-16 sm:pt-10 lg:min-h-[620px] lg:grid-cols-[1.1fr_0.9fr] lg:px-12 lg:py-16 xl:gap-x-16">

                {/* Main Content */}

                <div className="relative z-10 w-full min-w-0 text-left lg:col-start-1 lg:row-start-1 vc-fade-right">

                    {/* Introduction */}

                    <p className="mb-5 max-w-md text-[10px] font-semibold uppercase leading-relaxed tracking-[0.16em] text-muted sm:text-xs lg:mb-6">
                        Saúde, segurança e tranquilidade para a sua empresa
                    </p>

                    {/* Main Title */}

                    <h1 className="text-[clamp(2rem,8.5vw,3.75rem)] font-extrabold uppercase leading-[1.06] tracking-tight lg:text-[clamp(2.5rem,3.6vw,3.75rem)]">
                        <span className="block">Informações</span>
                        <span className="text-brand-teal">Vitais</span>{' '}
                        em segundos
                    </h1>

                    {/* Description */}

                    <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg lg:mt-6">
                        Plataforma para gestão e compartilhamento emergencial de dados essenciais de{' '}
                        <span className="font-semibold text-brand-teal">saúde</span>{' '}
                        via crachás inteligentes com{' '}
                        <span className="font-semibold text-brand-teal">QR Code.</span>
                    </p>

                    {/* Actions */}

                    <div className="mt-6 flex flex-col gap-3 min-[550px]:flex-row lg:mt-8 vc-fade-up vc-delay-2">
                        <Button to="/register/company" className="w-full text-center px-4! py-2.5! text-sm min-[550px]:w-auto lg:px-6! lg:py-3! lg:text-base">
                            Cadastrar empresa
                            <ArrowRight size={18} className="shrink-0" />
                        </Button>

                        <Button to="/register/company" variant="secondary" className="w-full text-center px-4! py-2.5! text-sm min-[550px]:w-auto lg:px-6! lg:py-3! lg:text-base">
                            Conheça a solução
                            <ArrowRight size={18} className="shrink-0" />
                        </Button>
                    </div>
                </div>

                {/* Hero Image Container */}

                <div className="relative z-10 mr-auto w-full min-w-0 max-w-[520px] lg:mx-auto lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:max-w-[560px] lg:[perspective:1100px] vc-fade-left vc-delay-1">

                    {/* Image Card */}

                    <div className="relative overflow-hidden rounded-2xl border border-white/80 bg-white shadow-[0_16px_40px_rgba(8,36,75,0.16)] sm:rounded-3xl lg:[transform:rotateY(-15deg)_rotateX(4deg)] lg:shadow-[0_28px_60px_rgba(8,36,75,0.22)]">
                        <img
                            src={heroImage}
                            alt="Crachá inteligente VitalCode e representação ilustrativa do perfil clínico emergencial"
                            width={1248}
                            height={1248}
                            loading="eager"
                            fetchPriority="high"
                            decoding="async"
                            className="block aspect-square h-auto w-full object-cover"
                        />
                    </div>
                </div>

                {/* Highlights */}

                <div className="relative z-10 grid w-full grid-cols-1 gap-5 text-left text-sm text-muted sm:grid-cols-3 lg:col-start-1 lg:row-start-2 lg:self-start">

                    {/* Emergency Access */}

                    <div className="flex items-center gap-3 vc-fade-up vc-delay-2">
                        <LockKeyhole size={30} className="shrink-0 text-brand-teal" />
                        <span>Acesso emergencial simplificado</span>
                    </div>

                    {/* Security */}

                    <div className="flex items-center gap-3 vc-fade-up vc-delay-3">
                        <ShieldCheck size={30} className="shrink-0 text-brand-teal" />
                        <span>Segurança e privacidade</span>
                    </div>

                    {/* Employee Management */}

                    <div className="flex items-center gap-3 vc-fade-up vc-delay-4">
                        <Users size={30} className="shrink-0 text-brand-teal" />
                        <span>Gestão de colaboradores</span>
                    </div>
                </div>
            </div>
        </section>
    );
}

// =====================================================================================
// Export

export default HeroSection;
