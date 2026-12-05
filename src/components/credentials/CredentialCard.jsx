
// =====================================================================================
// Imports

import {
    CalendarDays,
    CheckCircle2,
    IdCard,
    Info,
    ShieldCheck,
    ShieldOff
} from 'lucide-react';

// =====================================================================================
// Credential Card

export default function CredentialCard({
    credential,
    onRevoke,
    disabled = false
}) {

    // Format Issue Date

    const issuedAt = new Date(
        credential.issued_at
    ).toLocaleDateString('pt-BR');

    return (

        <article className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">

            {/* Credential Header */}

            <div className="flex items-center justify-between gap-3">

                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#08244B]/10 text-[#08244B]">

                    <IdCard size={25} aria-hidden="true" />

                </div>

                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">

                    <CheckCircle2 size={14} aria-hidden="true" />

                    Ativa

                </span>

            </div>

            {/* Credential Information */}

            <h3 className="mt-5 text-lg font-semibold text-[#08244B]">

                Credencial #{credential.id}

            </h3>

            <div className="mt-2 flex items-center gap-2 text-sm text-slate-500">

                <CalendarDays
                    size={16}
                    className="shrink-0"
                    aria-hidden="true"
                />

                <span>Emitida em {issuedAt}</span>

            </div>

            {/* Credential Status */}

            <div className="mt-5 flex flex-1 flex-col items-center justify-center rounded-xl border border-emerald-100 bg-emerald-50/60 px-4 py-6 text-center">

                <ShieldCheck
                    size={36}
                    className="text-[#00A58C]"
                    aria-hidden="true"
                />

                <p className="mt-3 text-sm font-semibold text-[#08244B]">

                    Credencial ativa

                </p>

                <p className="mt-2 text-xs leading-relaxed text-slate-600">

                    O QR Code associado a esta credencial
                    está habilitado para consultas emergenciais,
                    sujeito às validações de acesso.

                </p>

            </div>

            {/* Recovery Information */}

            <div className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-slate-500">

                <Info
                    size={15}
                    className="mt-0.5 shrink-0"
                    aria-hidden="true"
                />

                <p>

                    Caso tenha perdido o crachá, revogue esta
                    credencial e emita uma nova.

                </p>

            </div>

            {/* Revoke Action */}

            <button
                type="button"
                disabled={disabled}
                onClick={() => onRevoke(credential)}
                className="mt-5 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-red-200 px-4 py-3 text-sm font-semibold text-red-700 transition-colors hover:bg-red-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600 disabled:cursor-not-allowed disabled:opacity-50"
            >

                <ShieldOff size={17} aria-hidden="true" />

                Revogar credencial

            </button>

        </article>

    );

}
