// =====================================================================================
// Imports

import {
    Phone,
    PhoneCall,
    UserRound
} from 'lucide-react';

import {
    formatClinicalInformation,
    formatEmergencyPhone,
    getEmergencyPhoneHref
} from '../../utils/emergency/emergencyFormatters';

// =====================================================================================
// Main Component

function EmergencyContactCard({ contact }) {

    // Contact Information

    const contactName =
        formatClinicalInformation(contact?.nome);

    const contactPhone =
        formatEmergencyPhone(contact?.telefone);

    const phoneHref =
        getEmergencyPhoneHref(contact?.telefone);

    // Render

    return (

        <section
            aria-labelledby="emergency-contact-title"
            className="
                rounded-2xl border border-slate-200
                bg-white p-5 shadow-sm
            "
        >

            {/* Section Header */}

            <div className="flex items-center gap-3">

                <div className="
                    flex h-11 w-11 shrink-0 items-center
                    justify-center rounded-xl bg-teal-50
                ">

                    <PhoneCall
                        size={22}
                        className="text-[#008D7A]"
                    />

                </div>

                <h2
                    id="emergency-contact-title"
                    className="font-bold text-[#08244B]"
                >

                    Contato de emergência

                </h2>

            </div>

            {/* Contact Details */}

            <div className="mt-4 space-y-3 border-t border-slate-100 pt-4">

                <div className="flex items-start gap-3">

                    <UserRound
                        size={19}
                        className="mt-0.5 shrink-0 text-slate-500"
                    />

                    <p className="break-words text-lg font-semibold text-[#08244B]">

                        {contactName}

                    </p>

                </div>

                <div className="flex items-start gap-3">

                    <Phone
                        size={19}
                        className="mt-0.5 shrink-0 text-slate-500"
                    />

                    <p className="break-words text-base text-slate-700">

                        {contactPhone}

                    </p>

                </div>

            </div>

            {/* Call Action */}

            {phoneHref ? (

                <a
                    href={phoneHref}
                    className="
                        mt-5 flex min-h-12 w-full items-center
                        justify-center gap-2 rounded-xl
                        bg-[#08244B] px-4 py-3
                        font-semibold text-white
                        transition-colors hover:bg-[#123B65]
                        focus-visible:outline-2
                        focus-visible:outline-offset-4
                        focus-visible:outline-[#008D7A]
                    "
                >

                    <PhoneCall size={19} />

                    Ligar para contato

                </a>

            ) : (

                <p className="
                    mt-5 rounded-xl bg-slate-100
                    p-3 text-center text-sm text-slate-600
                ">

                    Número indisponível para ligação direta.

                </p>

            )}

        </section>

    );

}

// =====================================================================================
// Export

export default EmergencyContactCard;