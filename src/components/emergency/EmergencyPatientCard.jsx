// =====================================================================================
// Imports

import {
    UserRound,
    BriefcaseBusiness,
    Building2,
    CalendarDays
} from 'lucide-react';

import {
    formatClinicalInformation,
    formatBirthDate,
    calculateAge
} from '../../utils/emergency/emergencyFormatters';

// =====================================================================================
// Main Component

function EmergencyPatientCard({ employee, company }) {

    // Patient Information

    const fullName = [
        employee?.nome,
        employee?.sobrenome
    ]
        .filter(Boolean)
        .join(' ');

    const birthDate = formatBirthDate(
        employee?.data_nascimento
    );

    const age = calculateAge(
        employee?.data_nascimento
    );

    // Render

    return (

        <section
            aria-labelledby="emergency-patient-title"
            className="
                rounded-2xl border border-slate-200
                bg-white p-5 shadow-sm sm:p-6
            "
        >

            {/* Section Identification */}

            <div className="flex items-center gap-2 text-slate-500">

                <UserRound
                    size={17}
                    className="text-[#008D7A]"
                />

                <h2
                    id="emergency-patient-title"
                    className="text-xs font-semibold uppercase tracking-wider"
                >

                    Identificação do colaborador

                </h2>

            </div>

            {/* Patient Name */}

            <p className="
                mt-4 break-words text-2xl font-bold
                text-[#08244B] sm:text-3xl
            ">

                {formatClinicalInformation(fullName)}

            </p>

            {/* Patient Details */}

            <div className="mt-5 space-y-4 border-t border-slate-100 pt-5">

                {/* Job Position */}

                <div className="flex items-start gap-3">

                    <BriefcaseBusiness
                        size={20}
                        className="mt-0.5 shrink-0 text-[#008D7A]"
                    />

                    <div className="min-w-0">

                        <p className="text-xs text-slate-500">
                            Cargo
                        </p>

                        <p className="break-words font-medium text-slate-700">

                            {formatClinicalInformation(employee?.cargo)}

                        </p>

                    </div>

                </div>

                {/* Company */}

                <div className="flex items-start gap-3">

                    <Building2
                        size={20}
                        className="mt-0.5 shrink-0 text-[#008D7A]"
                    />

                    <div className="min-w-0">

                        <p className="text-xs text-slate-500">
                            Empresa
                        </p>

                        <p className="break-words font-medium text-slate-700">

                            {formatClinicalInformation(company?.nome)}

                        </p>

                    </div>

                </div>

                {/* Birth Date */}

                <div className="flex items-start gap-3">

                    <CalendarDays
                        size={20}
                        className="mt-0.5 shrink-0 text-[#008D7A]"
                    />

                    <div className="min-w-0">

                        <p className="text-xs text-slate-500">
                            Data de nascimento
                        </p>

                        <p className="font-medium text-slate-700">

                            {birthDate}

                            {age !== null && (

                                <span className="ml-2 text-slate-500">

                                    · {age} {age === 1 ? 'ano' : 'anos'}

                                </span>

                            )}

                        </p>

                    </div>

                </div>

            </div>

        </section>

    );

}

// =====================================================================================
// Export

export default EmergencyPatientCard;