// =====================================================================================
// Imports

import {
    ShieldAlert,
    WifiOff,
    Clock,
    AlertCircle,
    RefreshCw,
    Phone
} from 'lucide-react';

// =====================================================================================
// Error Configuration

const errorConfig = {

    unavailable: {

        icon: ShieldAlert,
        title: 'Credencial indisponível',
        description:
            'Não foi possível acessar as informações associadas a esta credencial emergencial.',
        guidance:
            'Verifique se o QR Code foi escaneado corretamente ou utilize outra credencial, caso esteja disponível.',
        retryable: false

    },

    network: {

        icon: WifiOff,
        title: 'Falha de conexão',
        description:
            'Não foi possível estabelecer uma conexão com a VitalCode.',
        guidance:
            'Verifique sua conexão com a internet e tente novamente.',
        retryable: true

    },

    'rate-limit': {

        icon: Clock,
        title: 'Limite de consultas atingido',
        description:
            'Muitas consultas foram realizadas em um curto período.',
        guidance:
            'Aguarde pelo menos um minuto antes de tentar novamente.',
        retryable: false

    },

    server: {

        icon: AlertCircle,
        title: 'Serviço temporariamente indisponível',
        description:
            'Ocorreu uma falha ao consultar as informações emergenciais.',
        guidance:
            'Tente novamente em alguns instantes.',
        retryable: true

    }

};

// =====================================================================================
// Main Component

function EmergencyAccessError({
    type = 'server',
    onRetry
}) {

    // Error Information

    const config =
        errorConfig[type] || errorConfig.server;

    const Icon = config.icon;

    // Render

    return (

        <section
            role="alert"
            className="
                mx-auto w-full max-w-lg rounded-2xl
                border border-slate-200 bg-white
                p-6 text-center shadow-sm sm:p-8
            "
        >

            {/* Error Icon */}

            <div className="
                mx-auto flex h-20 w-20 items-center
                justify-center rounded-full bg-amber-50
            ">

                <Icon
                    size={38}
                    className="text-amber-600"
                />

            </div>

            {/* Error Information */}

            <h2 className="mt-5 text-xl font-bold text-[#08244B]">

                {config.title}

            </h2>

            <p className="mt-3 text-sm leading-relaxed text-slate-600">

                {config.description}

            </p>

            <p className="mt-2 text-sm leading-relaxed text-slate-600">

                {config.guidance}

            </p>

            {/* Retry Action */}

            {config.retryable && typeof onRetry === 'function' && (

                <button
                    type="button"
                    onClick={onRetry}
                    className="
                        mt-6 flex min-h-12 w-full items-center
                        justify-center gap-2 rounded-xl
                        bg-[#08244B] px-4 py-3
                        font-semibold text-white
                        transition-colors hover:bg-[#123B65]
                        focus-visible:outline-2
                        focus-visible:outline-offset-4
                        focus-visible:outline-[#008D7A]
                    "
                >

                    <RefreshCw size={18} />

                    Tentar novamente

                </button>

            )}

            {/* Emergency Guidance */}

            <div className="
                mt-6 rounded-xl border border-red-100
                bg-red-50 p-4
            ">

                <p className="text-sm leading-relaxed text-red-900">

                    Não atrase o atendimento emergencial
                    devido à indisponibilidade das informações.

                </p>

                <a
                    href="tel:192"
                    className="
                        mt-3 inline-flex items-center gap-2
                        rounded-md font-bold text-red-800
                        hover:underline
                        focus-visible:outline-2
                        focus-visible:outline-offset-4
                        focus-visible:outline-red-700
                    "
                >

                    <Phone size={18} />

                    SAMU — 192

                </a>

            </div>

        </section>

    );

}

// =====================================================================================
// Export

export default EmergencyAccessError;