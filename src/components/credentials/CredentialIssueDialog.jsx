
// =====================================================================================
// Imports

import {
    useEffect,
    useRef,
    useState
} from 'react';

import {
    AlertTriangle,
    CheckCircle2,
    Download,
    LoaderCircle,
    Printer,
    X
} from 'lucide-react';

import { toast } from 'sonner';

import EmergencyBadge from './EmergencyBadge';

import {
    downloadEmergencyBadge,
    printEmergencyBadge
} from '../../utils/credentials/exportEmergencyBadge';

// =====================================================================================
// Credential Issue Dialog

export default function CredentialIssueDialog({
    credential,
    fullName,
    role,
    position,
    companyName,
    onClose
}) {

    // References

    const dialogRef = useRef(null);
    const badgeRef = useRef(null);
    const exportLockRef = useRef(false);

    // States

    const [acknowledged, setAcknowledged] = useState(false);
    const [exportAction, setExportAction] = useState(null);

    // Derived States

    const isExporting = exportAction !== null;
    const canClose = acknowledged && !isExporting;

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

        if (!canClose || exportLockRef.current) {

            return;

        }

        onClose();

    }

    // Handle Escape Key

    function handleCancel(event) {

        event.preventDefault();

        handleClose();

    }

    // Handle Download and Print

    async function handleExport(action) {

        if (exportLockRef.current) {

            return;

        }

        exportLockRef.current = true;

        setExportAction(action);

        try {

            if (!credential.qr_code) {

                throw new Error(
                    'O QR Code da credencial não está disponível.'
                );

            }

            if (action === 'download') {

                await downloadEmergencyBadge(
                    badgeRef.current,
                    credential.id
                );

                toast.success(
                    'Download do crachá solicitado com sucesso.'
                );

            } else {

                await printEmergencyBadge(
                    badgeRef.current
                );

            }

        } catch (error) {

            toast.error(
                error.message
                || 'Não foi possível exportar o crachá.'
            );

        } finally {

            exportLockRef.current = false;

            setExportAction(null);

        }

    }

    return (

        <dialog
            ref={dialogRef}
            onCancel={handleCancel}
            aria-labelledby="credential-issue-title"
            aria-describedby="credential-issue-description"
            className="fixed inset-0 m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-0 text-slate-900 shadow-2xl backdrop:bg-slate-950/60 vc-dialog-entry"
        >

            <div className="p-5 sm:p-6">

                {/* Dialog Header */}

                <div className="flex items-start gap-3">

                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">

                        <CheckCircle2
                            size={26}
                            aria-hidden="true"
                        />

                    </div>

                    <div className="min-w-0 flex-1">

                        <h2
                            id="credential-issue-title"
                            className="text-lg font-bold leading-tight text-[#08244B] sm:text-xl"
                        >

                            Credencial emitida com sucesso!

                        </h2>

                        <p
                            id="credential-issue-description"
                            className="mt-2 text-sm text-slate-500"
                        >

                            Seu crachá emergencial está pronto.

                        </p>

                    </div>

                    <button
                        type="button"
                        aria-label="Fechar visualização do crachá"
                        disabled={!canClose}
                        onClick={handleClose}
                        className="cursor-pointer rounded-lg p-2 text-slate-500 transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-[#08244B] disabled:cursor-not-allowed disabled:opacity-30"
                    >

                        <X size={20} aria-hidden="true" />

                    </button>

                </div>

                {/* Recovery Warning */}

                <div className="mt-5 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4">

                    <AlertTriangle
                        size={21}
                        className="mt-0.5 shrink-0 text-amber-600"
                        aria-hidden="true"
                    />

                    <div>

                        <p className="text-sm font-semibold text-amber-900">

                            Salve seu crachá antes de sair

                        </p>

                        <p className="mt-1 text-xs leading-relaxed text-amber-800">

                            Por segurança, o QR Code original
                            não poderá ser recuperado após o
                            fechamento desta janela. Guarde o
                            arquivo em um local seguro.

                        </p>

                    </div>

                </div>

                {/* Emergency Badge Preview */}

                <div className="mt-5 flex justify-center rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:p-6">

                    <div
                        ref={badgeRef}
                        className="w-full max-w-[320px]"
                    >

                        <EmergencyBadge
                            fullName={fullName}
                            role={role}
                            position={position}
                            companyName={companyName}
                            qrCode={credential.qr_code}
                        />

                    </div>

                </div>

                {/* Export Actions */}

                <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">

                    <button
                        type="button"
                        disabled={isExporting || !credential.qr_code}
                        onClick={() => handleExport('download')}
                        className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#08244B] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#12365F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#08244B] disabled:cursor-not-allowed disabled:opacity-50"
                    >

                        {exportAction === 'download' ? (

                            <LoaderCircle
                                size={18}
                                className="animate-spin"
                                aria-hidden="true"
                            />

                        ) : (

                            <Download
                                size={18}
                                aria-hidden="true"
                            />

                        )}

                        {exportAction === 'download'
                            ? 'Gerando arquivo...'
                            : 'Baixar crachá'
                        }

                    </button>

                    <button
                        type="button"
                        disabled={isExporting || !credential.qr_code}
                        onClick={() => handleExport('print')}
                        className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-[#08244B] transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#08244B] disabled:cursor-not-allowed disabled:opacity-50"
                    >

                        {exportAction === 'print' ? (

                            <LoaderCircle
                                size={18}
                                className="animate-spin"
                                aria-hidden="true"
                            />

                        ) : (

                            <Printer
                                size={18}
                                aria-hidden="true"
                            />

                        )}

                        {exportAction === 'print'
                            ? 'Preparando impressão...'
                            : 'Imprimir crachá'
                        }

                    </button>

                </div>

                {/* Acknowledgment */}

                <label className="mt-5 flex cursor-pointer items-start gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4">

                    <input
                        type="checkbox"
                        checked={acknowledged}
                        disabled={isExporting}
                        onChange={event => {

                            setAcknowledged(event.target.checked);

                        }}
                        className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer accent-[#08244B]"
                    />

                    <span className="text-xs leading-relaxed text-slate-600">

                        Estou ciente de que não poderei recuperar
                        este QR Code posteriormente.

                    </span>

                </label>

                {/* Finish Action */}

                <button
                    type="button"
                    disabled={!canClose}
                    onClick={handleClose}
                    className="mt-4 inline-flex w-full cursor-pointer items-center justify-center rounded-xl bg-[#08244B] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#12365F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#08244B] disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-500"
                >

                    Concluir

                </button>

            </div>

        </dialog>

    );

}
