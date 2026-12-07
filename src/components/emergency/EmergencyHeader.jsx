// =====================================================================================
// Imports

import { ShieldCheck } from 'lucide-react';

import Logo from '../common/Logo';

// =====================================================================================
// Main Component

function EmergencyHeader({ isValid = false }) {

    return (

        <header className="bg-[#08244B] text-white">

            <div className="mx-auto max-w-5xl px-4 py-5 sm:px-6">

                {/* Brand */}

                <div className="flex flex-wrap items-center justify-between gap-4">

                    <Logo size="w-40" />

                    {isValid && (

                        <div className="
                            inline-flex items-center gap-2 rounded-full
                            border border-teal-400/30 bg-teal-400/10
                            px-3 py-2 text-xs font-medium text-teal-200
                        ">

                            <ShieldCheck size={16} />

                            Credencial válida

                        </div>

                    )}

                </div>

                {/* Page Identification */}

                <div className="mt-5 border-t border-white/15 pt-5">

                    <h1 className="text-xl font-bold sm:text-2xl">

                        Atendimento emergencial

                    </h1>

                    <p className="mt-1 text-sm leading-relaxed text-slate-300">

                        Informações essenciais de saúde do colaborador.

                    </p>

                </div>

            </div>

            <div className="h-1 bg-[#00BDA0]" />

        </header>

    );

}

// =====================================================================================
// Export

export default EmergencyHeader;