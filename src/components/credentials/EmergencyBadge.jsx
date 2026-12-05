
// =====================================================================================
// Imports

import { HeartPulse } from 'lucide-react';

import vitalCodeLogo from '../../assets/brand/vital-code-logo-sem-fundo.png';

// =====================================================================================
// Role Labels

const roleLabels = {
    admin: 'Administrador',
    employee: 'Colaborador'
};

// =====================================================================================
// Emergency Badge

export default function EmergencyBadge({
    fullName,
    role,
    position,
    companyName,
    qrCode
}) {

    const roleLabel = roleLabels[role] || 'Colaborador';

    return (

        <article
            aria-label="Crachá emergencial VitalCode"
            className="mx-auto w-full max-w-[320px] overflow-hidden rounded-[24px] border border-slate-200 bg-white text-slate-900"
            style={{ fontFamily: 'Arial, sans-serif' }}
        >

            {/* Badge Header */}

            <header className="flex flex-col items-center bg-[#08244B] px-6 pb-5 pt-6 text-white">

                <div className="flex items-center justify-center gap-2">

                    <img
                        src={vitalCodeLogo}
                        alt=""
                        className="h-8 w-8 object-contain"
                    />

                    <span className="text-2xl font-bold tracking-tight">
                        VitalCode
                    </span>

                </div>

                <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-blue-100">
                    Credencial emergencial
                </p>

            </header>

            {/* Brand Divider */}

            <div className="h-[5px] bg-[#00BDA0]" />

            {/* Badge Content */}

            <div className="flex flex-col items-center px-5 pb-6 pt-6 text-center">

                {/* Membership Role */}

                <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                    {roleLabel}
                </p>

                {/* Employee Information */}

                <h2 className="mt-2 w-full break-words text-xl font-semibold leading-tight text-[#08244B]">
                    {fullName}
                </h2>

                <p className="mt-2 w-full break-words text-sm text-slate-600">
                    {position}
                </p>

                <p className="mt-1 w-full break-words text-xs text-slate-500">
                    {companyName}
                </p>

                {/* Emergency QR Code */}

                <div className="mt-6 w-full max-w-[224px] rounded-2xl border border-slate-200 bg-white p-2">

                    <img
                        src={qrCode}
                        alt="QR Code de acesso às informações clínicas emergenciais"
                        width={400}
                        height={400}
                        draggable={false}
                        className="block aspect-square h-auto w-full object-contain"
                    />

                </div>

                {/* Emergency Instructions */}

                <p className="mt-5 text-xs font-semibold text-[#08244B]">
                    Escaneie em caso de emergência
                </p>

                <p className="mt-2 text-xs leading-relaxed text-slate-500">
                    Acesso às informações clínicas essenciais
                </p>

            </div>

            {/* Badge Footer */}

            <footer className="flex items-center justify-center gap-2 bg-[#08244B] px-4 py-5 text-white">

                <HeartPulse
                    size={16}
                    className="shrink-0 text-[#00BDA0]"
                    aria-hidden="true"
                />

                <p className="text-xs font-medium">
                    Informação que protege vidas.
                </p>

            </footer>

        </article>

    );

}
