// =====================================================================================
// Imports

import {
    AlertTriangle,
    HeartPulse,
    Pill,
    ClipboardList,
    Info
} from 'lucide-react';

import {
    formatClinicalInformation
} from '../../utils/emergency/emergencyFormatters';

// =====================================================================================
// Section Configuration

const sectionConfig = {

    allergies: {

        title: 'Alergias',
        icon: AlertTriangle,
        headerClass: 'bg-red-50 text-red-800',
        iconClass: 'text-red-600',
        borderClass: 'border-red-200'

    },

    conditions: {

        title: 'Condições de saúde',
        icon: HeartPulse,
        headerClass: 'bg-blue-50 text-blue-900',
        iconClass: 'text-blue-600',
        borderClass: 'border-slate-200'

    },

    medications: {

        title: 'Medicamentos em uso',
        icon: Pill,
        headerClass: 'bg-teal-50 text-teal-900',
        iconClass: 'text-teal-700',
        borderClass: 'border-slate-200'

    },

    surgeries: {

        title: 'Histórico de cirurgias',
        icon: ClipboardList,
        headerClass: 'bg-violet-50 text-violet-900',
        iconClass: 'text-violet-600',
        borderClass: 'border-slate-200'

    }

};

// =====================================================================================
// Main Component

function EmergencyClinicalSection({ type, value }) {

    // Section Information

    const config = sectionConfig[type];

    if (!config) {
        return null;
    }

    const Icon = config.icon;

    const information = formatClinicalInformation(value);

    // Allergy Information States

    const normalizedInformation =
        information.toLowerCase();

    const hasNoKnownAllergies =
        type === 'allergies' &&
        normalizedInformation === 'não possuo alergias conhecidas';

    const hasUnknownAllergies =
        type === 'allergies' &&
        [
            'não sei',
            'não sei informar',
            'não informado'
        ].includes(normalizedInformation);

    const hasReportedAllergies =
        type === 'allergies' &&
        !hasNoKnownAllergies &&
        !hasUnknownAllergies;

    // Section Styles

    let headerClass = config.headerClass;
    let iconClass = config.iconClass;
    let borderClass = config.borderClass;

    if (hasNoKnownAllergies) {

        headerClass = 'bg-slate-50 text-slate-700';
        iconClass = 'text-slate-500';
        borderClass = 'border-slate-200';

    }

    if (hasUnknownAllergies) {

        headerClass = 'bg-amber-50 text-amber-900';
        iconClass = 'text-amber-600';
        borderClass = 'border-amber-200';

    }

    // Render

    return (

        <section
            aria-labelledby={`emergency-section-${type}`}
            className={`
                overflow-hidden rounded-2xl border
                bg-white shadow-sm
                ${borderClass}
            `}
        >

            {/* Section Header */}

            <div className={`
                flex items-center gap-3 px-5 py-4
                ${headerClass}
            `}>

                <Icon
                    size={22}
                    className={`shrink-0 ${iconClass}`}
                />

                <h2
                    id={`emergency-section-${type}`}
                    className="font-semibold"
                >

                    {config.title}

                </h2>

            </div>

            {/* Clinical Information */}

            <div className="p-5">

                <p className={`
                    whitespace-pre-wrap break-words
                    text-base leading-relaxed
                    ${hasReportedAllergies
                        ? 'font-semibold text-red-800'
                        : 'text-slate-700'
                    }
                `}>

                    {information}

                </p>

                {/* Unknown Allergy Warning */}

                {hasUnknownAllergies && (

                    <div className="
                        mt-3 flex items-start gap-2
                        text-xs leading-relaxed text-amber-800
                    ">

                        <Info
                            size={15}
                            className="mt-0.5 shrink-0"
                        />

                        A ausência de informação não significa
                        ausência de alergias.

                    </div>

                )}

            </div>

        </section>

    );

}

// =====================================================================================
// Export

export default EmergencyClinicalSection;