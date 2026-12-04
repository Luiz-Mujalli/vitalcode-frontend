// =====================================================================================
// Imports

import {
    CheckCircle2,
    ClipboardList,
    AlertCircle,
    LoaderCircle
} from 'lucide-react';

// =====================================================================================
// Main Component

function ClinicalProfileStatus({
    status,
    isLoading = false
}) {

    // Loading Status

    if (isLoading) {

        return (

            <div className="flex items-center gap-2 text-sm text-muted">

                <LoaderCircle
                    size={18}
                    className="animate-spin"
                />

                Consultando situação da ficha...

            </div>

        );

    }

    // Status Unavailable

    if (!status) {

        return (

            <div className="flex items-center gap-2 text-sm text-muted">

                <AlertCircle size={18} />

                Status indisponível

            </div>

        );

    }

    // Status Configuration

    const isComplete = status.clinical_profile_complete;

    const exists = status.clinical_profile_exists;

    const Icon = isComplete
        ? CheckCircle2
        : exists
            ? AlertCircle
            : ClipboardList;

    const title = isComplete
        ? 'Ficha clínica completa'
        : exists
            ? 'Ficha clínica incompleta'
            : 'Ficha clínica não cadastrada';

    const description = isComplete
        ? 'As informações necessárias foram preenchidas.'
        : exists
            ? 'Preencha as informações pendentes para habilitar a emissão de credenciais.'
            : 'Cadastre suas informações clínicas para iniciar.';

    // =================================================================================
    // Component Content

    return (

        <div
            role="status"
            className={`
                flex items-start gap-4 rounded-xl border p-5
                ${isComplete
                    ? 'border-success/20 bg-success/5'
                    : 'border-warning/20 bg-warning/5'
                }
            `}
        >

            <div
                className={`
                    flex size-11 shrink-0 items-center
                    justify-center rounded-xl
                    ${isComplete
                        ? 'bg-success/10 text-success'
                        : 'bg-warning/10 text-warning'
                    }
                `}
            >

                <Icon size={24} />

            </div>

            <div>

                <h3 className="font-bold text-brand-navy">

                    {title}

                </h3>

                <p className="mt-1 text-sm leading-relaxed text-muted">

                    {description}

                </p>

            </div>

        </div>

    );

}

// =====================================================================================
// Export

export default ClinicalProfileStatus;