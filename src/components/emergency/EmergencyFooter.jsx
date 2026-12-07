// =====================================================================================
// Imports

import {
    HeartPulse,
    Info,
    Phone
} from 'lucide-react';

// =====================================================================================
// Main Component

function EmergencyFooter({ showDisclaimer = false }) {

    return (

        <footer className="mt-auto">

            {/* Clinical Information Disclaimer */}

            {showDisclaimer && (

                <div className="mx-auto max-w-5xl px-4 pb-6 sm:px-6">

                    <div className="
                        rounded-2xl border border-amber-200
                        bg-amber-50 p-4
                    ">

                        <div className="flex items-start gap-3">

                            <Info
                                size={20}
                                className="mt-0.5 shrink-0 text-amber-700"
                            />

                            <div className="min-w-0">

                                <h2 className="font-semibold text-amber-900">

                                    Informações autodeclaradas

                                </h2>

                                <p className="
                                    mt-1 text-sm leading-relaxed
                                    text-amber-900
                                ">

                                    As informações desta página foram
                                    fornecidas pelo próprio colaborador
                                    e não substituem avaliação médica,
                                    exames ou protocolos de atendimento.

                                </p>

                                <a
                                    href="tel:192"
                                    className="
                                        mt-3 inline-flex items-center gap-2
                                        rounded-md text-sm font-semibold
                                        text-amber-900 hover:underline
                                        focus-visible:outline-2
                                        focus-visible:outline-offset-4
                                        focus-visible:outline-amber-700
                                    "
                                >

                                    <Phone size={16} />

                                    Em caso de emergência, SAMU — 192

                                </a>

                            </div>

                        </div>

                    </div>

                </div>

            )}

            {/* Brand Footer */}

            <div className="bg-[#08244B] px-4 py-6 text-center">

                <div className="flex items-center justify-center gap-2">

                    <HeartPulse
                        size={23}
                        className="text-[#00BDA0]"
                    />

                    <span className="text-lg font-bold text-white">

                        VitalCode

                    </span>

                </div>

                <p className="mt-2 text-sm text-slate-300">

                    Informação que protege vidas.

                </p>

                <p className="mt-3 text-xs text-slate-400">

                    Plataforma de identificação emergencial.

                </p>

            </div>

        </footer>

    );

}

// =====================================================================================
// Export

export default EmergencyFooter;