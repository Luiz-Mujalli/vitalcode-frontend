// =====================================================================================
// Imports

import {
    Users,
    Settings,
    FileText,
    ChartNoAxesColumnIncreasing
} from 'lucide-react';

// =====================================================================================
// Section Data

const highlights = [
    {
        icon: Users,
        text: 'Ajuda a reduzir riscos'
    },
    {
        icon: Settings,
        text: 'Agiliza o acesso às informações'
    },
    {
        icon: FileText,
        text: 'Fortalece a gestão de SST'
    },
    {
        icon: ChartNoAxesColumnIncreasing,
        text: 'Promove uma cultura de segurança'
    }
];

// =====================================================================================
// Main Component

function AboutSection() {
    return (
        <section
            id="solucao"
            className="scroll-mt-28 bg-background py-16"
        >
            <div className="mx-auto max-w-7xl px-6">

                <div className="grid items-center gap-8 lg:grid-cols-2 vc-reveal">

                    <div>
                        <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-muted">
                            Mais segurança para pessoas e empresas
                        </p>

                        <h2 className="text-3xl font-extrabold sm:text-4xl">
                            Cuidar de quem faz
                            <br />
                            <span className="text-brand-teal">
                                a sua empresa
                            </span>{' '}
                            acontecer.
                        </h2>
                    </div>

                    <p className="text-lg leading-relaxed text-muted">
                        A <strong>VitalCode</strong> conecta tecnologia e saúde para
                        facilitar o acesso às informações essenciais
                        dos seus colaboradores em situações de
                        emergência, de forma rápida e organizada.
                    </p>

                </div>

                <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 vc-reveal">

                    {highlights.map(({ icon: Icon, text }) => (
                        <div
                            key={text}
                            className="flex items-center gap-4"
                        >
                            <Icon
                                size={32}
                                className="shrink-0 text-brand-teal"
                            />

                            <p className="text-sm font-medium">
                                {text}
                            </p>
                        </div>
                    ))}

                </div>
            </div>
        </section>
    );
}

// =====================================================================================
// Export

export default AboutSection;