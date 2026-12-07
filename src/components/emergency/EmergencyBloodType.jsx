// =====================================================================================
// Imports

import { Droplet, Info } from 'lucide-react';

import {
    formatClinicalInformation
} from '../../utils/emergency/emergencyFormatters';

// =====================================================================================
// Constants

const knownBloodTypes = [
    'A+',
    'A-',
    'B+',
    'B-',
    'AB+',
    'AB-',
    'O+',
    'O-'
];

// =====================================================================================
// Main Component

function EmergencyBloodType({ bloodType }) {

    // Blood Type Information

    const formattedBloodType =
        formatClinicalInformation(bloodType);

    const isKnown =
        knownBloodTypes.includes(formattedBloodType);

    // Render

    return (

        <section
            aria-labelledby="emergency-blood-type-title"
            className="
                rounded-2xl border border-slate-200
                bg-white p-5 shadow-sm
            "
        >

            <div className="flex items-center gap-4">

                {/* Blood Type Icon */}

                <div className="
                    flex h-14 w-14 shrink-0 items-center
                    justify-center rounded-xl bg-red-50
                ">

                    <Droplet
                        size={30}
                        className="text-red-600"
                    />

                </div>

                {/* Blood Type Value */}

                <div className="min-w-0 flex-1">

                    <h2
                        id="emergency-blood-type-title"
                        className="font-semibold text-[#08244B]"
                    >

                        Tipo sanguíneo

                    </h2>

                    <p className={`
                        mt-1 break-words font-bold
                        ${isKnown
                            ? 'text-3xl text-red-700'
                            : 'text-lg text-slate-600'
                        }
                    `}>

                        {formattedBloodType}

                    </p>

                </div>

            </div>

            {/* Medical Disclaimer */}

            <div className="
                mt-4 flex items-start gap-2
                border-t border-slate-100 pt-3
            ">

                <Info
                    size={15}
                    className="mt-0.5 shrink-0 text-slate-500"
                />

                <p className="text-xs leading-relaxed text-slate-600">

                    Informação autodeclarada. O tipo sanguíneo deve
                    ser confirmado antes de qualquer transfusão.

                </p>

            </div>

        </section>

    );

}

// =====================================================================================
// Export

export default EmergencyBloodType;