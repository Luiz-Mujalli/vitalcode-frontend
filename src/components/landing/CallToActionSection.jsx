// =====================================================================================
// Imports

import {
    ArrowRight,
    Users,
    Heart,
    Building2
} from 'lucide-react';

import Button from '../ui/Button';

import workerImage from '../../assets/images/worker-vitalcode.webp';
import workerTransparentImage from '../../assets/images/worker-vitalcode-transparent.webp';
import footerImage from '../../assets/images/footer-image.webp';

// =====================================================================================
// Main Component

function CallToActionSection() {
    return (
        <>
            {/* Institutional Section */}

            <section
                id="para-empresas"
                className="relative isolate z-10 scroll-mt-28 bg-surface"
            >

                {/* Decorative Background */}

                <svg
                    aria-hidden="true"
                    viewBox="0 0 420 300"
                    preserveAspectRatio="xMinYMax meet"
                    className="pointer-events-none absolute bottom-0 left-0 h-[65%] w-[30%] text-brand-teal"
                >

                    {/* Outer Layer */}

                    <path
                        d="M0 30 L420 300 H0 Z"
                        fill="currentColor"
                        opacity="0.035"
                    />

                    {/* Middle Layer */}

                    <path
                        d="M0 100 L300 300 H0 Z"
                        fill="currentColor"
                        opacity="0.055"
                    />

                    {/* Inner Layer */}

                    <path
                        d="M0 180 L180 300 H0 Z"
                        fill="currentColor"
                        opacity="0.075"
                    />

                </svg>

                {/* Desktop Worker Image */}

                <div className="pointer-events-none absolute -top-8 right-0 bottom-0 hidden w-[50%] lg:block">

                    {/* Original Image */}

                    <div className="absolute inset-x-0 top-8 bottom-0 overflow-hidden">

                        <img
                            src={workerImage}
                            alt="Colaborador utilizando o crachá VitalCode"
                            className="absolute -top-8 left-0 h-[calc(100%+32px)] w-full object-cover object-top"
                            style={{
                                maskImage:
                                    'radial-gradient(ellipse 100% 115% at 100% 50%, black 75%, transparent 100%)'
                            }}
                        />

                    </div>

                    {/* Worker Helmet Overlay */}

                    <img
                        src={workerTransparentImage}
                        alt=""
                        aria-hidden="true"
                        className="absolute inset-0 h-full w-full object-cover object-top"
                        style={{
                            maskImage:
                                'linear-gradient(to bottom, black 0px, black 36px, transparent 56px)'
                        }}
                    />

                </div>

                {/* Content Container */}

                <div className="relative z-10 mx-auto flex min-h-[440px] max-w-7xl flex-col justify-center px-6 py-16 vc-reveal">

                    {/* Institutional Content */}

                    <div className="lg:w-[48%]">

                        <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-muted">
                            Pessoas no centro da sua empresa
                        </p>

                        <h2 className="text-3xl font-extrabold sm:text-4xl">
                            Tecnologia que
                            <br />
                            <span className="text-brand-teal">
                                valoriza vidas.
                            </span>
                        </h2>

                        <p className="mt-5 leading-relaxed text-muted">
                            A VitalCode é mais do que uma ferramenta
                            de segurança. É um compromisso com as
                            pessoas que constroem a sua empresa
                            todos os dias.
                        </p>

                        {/* Highlights */}

                        <div className="mt-8 flex flex-wrap gap-6">

                            <div className="flex items-center gap-2 text-sm">
                                <Users className="text-brand-teal" />
                                Mais segurança
                            </div>

                            <div className="flex items-center gap-2 text-sm">
                                <Heart className="text-brand-teal" />
                                Mais tranquilidade
                            </div>

                            <div className="flex items-center gap-2 text-sm">
                                <Building2 className="text-brand-teal" />
                                Mais confiança
                            </div>

                        </div>

                    </div>

                    {/* Mobile Worker Image */}

                    <img
                        src={workerImage}
                        alt="Colaborador utilizando o crachá VitalCode"
                        className="mt-10 w-full rounded-3xl object-cover lg:hidden"
                    />

                </div>
            </section>

            {/* Final CTA */}

            <section className="relative isolate overflow-hidden bg-brand-gradient py-16 text-white">

                {/* Background Image */}

                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-cover bg-center"
                    style={{
                        backgroundImage: `url(${footerImage})`
                    }}
                />

                {/* Gradient Overlay */}

                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-brand-gradient opacity-20"
                />

                {/* Content Container */}

                <div className="relative z-10 mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-6 lg:flex-row lg:items-center vc-reveal">

                    <div>
                        <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-white/80">
                            Pronto para implementar?
                        </p>

                        <h2 className="text-3xl font-extrabold sm:text-4xl">
                            Leve mais segurança
                            <br />
                            e tranquilidade para{' '}
                            <span className="text-brand-accent">
                                a sua empresa.
                            </span>
                        </h2>

                        <p className="mt-4 max-w-xl text-white/85">
                            Conheça uma nova forma de organizar
                            informações essenciais de saúde e
                            segurança na sua organização.
                        </p>
                    </div>

                    <Button
                        to="/register/company"
                        variant="secondary"
                        className="shrink-0 bg-white! hover:bg-gray-200! transition-colors text-center max-[336px]:px-3! max-[336px]:text-sm"
                    >
                        Cadastrar minha empresa
                        <ArrowRight size={18} className="shrink-0" />
                    </Button>

                </div>
            </section>

        </>
    );
}

// =====================================================================================
// Export

export default CallToActionSection;