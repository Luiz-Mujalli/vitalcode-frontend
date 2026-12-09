
// =====================================================================================
// Imports

import {
    useEffect,
    useRef,
    useState
} from 'react';

import {
    AlertTriangle,
    LoaderCircle,
    ShieldOff,
    X
} from 'lucide-react';

// =====================================================================================
// Credential Revoke Dialog

export default function CredentialRevokeDialog({
    credential,
    onClose,
    onConfirm,
    isRevoking = false
}) {

    // References

    const dialogRef = useRef(null);
    const submitLockRef = useRef(false);

    // States

    const [acknowledged, setAcknowledged] = useState(false);

    // Derived States

    const canConfirm = acknowledged && !isRevoking;

    const issuedAt = new Date(
        credential.issued_at
    ).toLocaleDateString('pt-BR');

    // Open Native Dialog

    useEffect(() => {

        const dialog = dialogRef.current;

        if (!dialog) {

            return;

        }

        if (!dialog.open) {

            dialog.showModal();

        }

        return () => {

            if (dialog.open) {

                dialog.close();

            }

        };

    }, []);

    // Handle Close

    function handleClose() {

        if (isRevoking || submitLockRef.current) {

            return;

        }

        onClose();

    }

    // Handle Escape Key

    function handleCancel(event) {

        event.preventDefault();

        handleClose();

    }

    // Handle Revocation Confirmation

    async function handleConfirm() {

        if (!canConfirm || submitLockRef.current) {

            return;

        }

        submitLockRef.current = true;

        try {

            await onConfirm(credential.id);

        } finally {

            submitLockRef.current = false;

        }

    }

    return (

        <dialog
            ref={dialogRef}
            onCancel={handleCancel}
            aria-labelledby="credential-revoke-title"
            aria-describedby="credential-revoke-description"
            className="fixed inset-0 m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-lg overflow-y-auto rounded-2xl border border-slate-200 bg-white p-0 text-slate-900 shadow-2xl backdrop:bg-slate-950/60 vc-dialog-entry"
        >

            <div className="p-5 sm:p-6">

                {/* Dialog Header */}

                <div className="flex items-start gap-3">

                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-red-50 text-red-700">

                        <ShieldOff
                            size={25}
                            aria-hidden="true"
                        />

                    </div>

                    <div className="min-w-0 flex-1">

                        <h2
                            id="credential-revoke-title"
                            className="text-xl font-bold text-[#08244B]"
                        >

                            Revogar credencial?

                        </h2>

                        <p
                            id="credential-revoke-description"
                            className="mt-1 text-sm text-slate-500"
                        >

                            Esta ação não poderá ser desfeita.

                        </p>

                    </div>

                    <button
                        type="button"
                        aria-label="Fechar confirmação de revogação"
                        disabled={isRevoking}
                        onClick={handleClose}
                        className="cursor-pointer rounded-lg p-2 text-slate-500 transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-[#08244B] disabled:cursor-not-allowed disabled:opacity-50"
                    >

                        <X size={20} aria-hidden="true" />

                    </button>

                </div>

                {/* Selected Credential */}

                <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4">

                    <p className="text-sm font-semibold text-[#08244B]">

                        Credencial #{credential.id}

                    </p>

                    <p className="mt-1 text-xs text-slate-500">

                        Emitida em {issuedAt}

                    </p>

                </div>

                {/* Revocation Warning */}

                <div className="mt-4 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4">

                    <AlertTriangle
                        size={21}
                        className="mt-0.5 shrink-0 text-red-600"
                        aria-hidden="true"
                    />

                    <div>

                        <p className="text-sm font-semibold text-red-900">

                            Atenção

                        </p>

                        <p className="mt-2 text-xs leading-relaxed text-red-800">

                            O QR Code desta credencial será
                            invalidado permanentemente. Todos
                            os crachás impressos ou digitais
                            associados deixarão de funcionar.

                        </p>

                        <p className="mt-2 text-xs leading-relaxed text-red-800">

                            Sua ficha clínica e suas outras
                            credenciais não serão excluídas.

                        </p>

                    </div>

                </div>

                {/* Acknowledgment */}

                <label className="mt-5 flex cursor-pointer items-start gap-3 rounded-xl border border-slate-200 p-4">

                    <input
                        type="checkbox"
                        checked={acknowledged}
                        disabled={isRevoking}
                        onChange={event => {

                            setAcknowledged(event.target.checked);

                        }}
                        className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer accent-red-700"
                    />

                    <span className="text-sm leading-relaxed text-slate-600">

                        Estou ciente das consequências
                        da revogação.

                    </span>

                </label>

                {/* Dialog Actions */}

                <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">

                    <button
                        type="button"
                        disabled={isRevoking}
                        onClick={handleClose}
                        className="inline-flex cursor-pointer items-center justify-center rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-600 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-500 disabled:cursor-not-allowed disabled:opacity-50"
                    >

                        Cancelar

                    </button>

                    <button
                        type="button"
                        disabled={!canConfirm}
                        onClick={handleConfirm}
                        className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-red-700 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-red-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-500"
                    >

                        {isRevoking && (

                            <LoaderCircle
                                size={17}
                                className="shrink-0 animate-spin"
                                aria-hidden="true"
                            />

                        )}

                        {isRevoking
                            ? 'Revogando...'
                            : 'Revogar credencial'
                        }

                    </button>

                </div>

            </div>

        </dialog>

    );

}
