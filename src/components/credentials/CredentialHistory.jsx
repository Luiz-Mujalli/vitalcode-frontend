
// =====================================================================================
// Imports

import {
    History,
    Info,
    ShieldOff
} from 'lucide-react';

// =====================================================================================
// Format Credential Date

function formatDate(value) {

    if (!value) {

        return '—';

    }

    return new Date(value).toLocaleDateString('pt-BR');

}

// =====================================================================================
// Credential History

export default function CredentialHistory({
    credentials = []
}) {

    // Filter and Sort Revoked Credentials

    const revokedCredentials = credentials
        .filter(credential => credential.status === 'revoked')
        .sort((first, second) => {

            return new Date(second.revoked_at)
                - new Date(first.revoked_at);

        });

    return (

        <section
            aria-labelledby="credential-history-title"
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
        >

            {/* Section Header */}

            <div className="flex items-start gap-3">

                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#08244B]/10 text-[#08244B]">

                    <History size={22} aria-hidden="true" />

                </div>

                <div>

                    <h2
                        id="credential-history-title"
                        className="text-lg font-semibold text-[#08244B]"
                    >

                        Histórico de credenciais

                    </h2>

                    <p className="mt-1 text-sm text-slate-500">

                        Acompanhe suas credenciais revogadas.

                    </p>

                </div>

            </div>

            {/* Empty State */}

            {revokedCredentials.length === 0 ? (

                <div className="mt-6 flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-200 bg-slate-50 px-4 py-10 text-center">

                    <History
                        size={32}
                        className="text-slate-400"
                        aria-hidden="true"
                    />

                    <p className="mt-3 text-sm font-semibold text-[#08244B]">

                        Nenhuma credencial revogada

                    </p>

                    <p className="mt-2 max-w-sm text-xs leading-relaxed text-slate-500">

                        As credenciais que você revogar
                        aparecerão neste histórico.

                    </p>

                </div>

            ) : (

                <>

                    {/* Credential History Table */}

                    <div className="mt-6 overflow-x-auto rounded-xl border border-slate-200">

                        <table className="w-full min-w-[520px] text-left text-sm">

                            <caption className="sr-only">

                                Histórico de credenciais emergenciais revogadas

                            </caption>

                            <thead className="bg-slate-50 text-xs font-semibold text-slate-600">

                                <tr>

                                    <th scope="col" className="px-4 py-3">
                                        Credencial
                                    </th>

                                    <th scope="col" className="px-4 py-3">
                                        Emissão
                                    </th>

                                    <th scope="col" className="px-4 py-3">
                                        Revogação
                                    </th>

                                    <th scope="col" className="px-4 py-3">
                                        Status
                                    </th>

                                </tr>

                            </thead>

                            <tbody className="divide-y divide-slate-100">

                                {revokedCredentials.map(credential => (

                                    <tr
                                        key={credential.id}
                                        className="transition-colors hover:bg-slate-50"
                                    >

                                        <td className="whitespace-nowrap px-4 py-4 font-semibold text-[#08244B]">

                                            #{credential.id}

                                        </td>

                                        <td className="whitespace-nowrap px-4 py-4 text-slate-600">

                                            {formatDate(credential.issued_at)}

                                        </td>

                                        <td className="whitespace-nowrap px-4 py-4 text-slate-600">

                                            {formatDate(credential.revoked_at)}

                                        </td>

                                        <td className="px-4 py-4">

                                            <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">

                                                <ShieldOff
                                                    size={13}
                                                    aria-hidden="true"
                                                />

                                                Revogada

                                            </span>

                                        </td>

                                    </tr>

                                ))}

                            </tbody>

                        </table>

                    </div>

                    {/* History Information */}

                    <div className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-slate-500">

                        <Info
                            size={15}
                            className="mt-0.5 shrink-0"
                            aria-hidden="true"
                        />

                        <p>

                            Credenciais revogadas não podem
                            ser reativadas.

                        </p>

                    </div>

                </>

            )}

        </section>

    );

}
