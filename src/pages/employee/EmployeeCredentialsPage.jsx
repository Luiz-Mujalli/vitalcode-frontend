
// =====================================================================================
// Imports

import {
    useEffect,
    useRef,
    useState
} from 'react';

import {
    AlertCircle,
    CheckCircle2,
    HeartPulse,
    IdCard,
    Info,
    LoaderCircle,
    Plus,
    RefreshCw,
    ShieldCheck
} from 'lucide-react';

import { toast } from 'sonner';

import useAuth from '../../hooks/useAuth';

import Button from '../../components/ui/Button';

import CredentialCard from '../../components/credentials/CredentialCard';
import CredentialHistory from '../../components/credentials/CredentialHistory';
import CredentialIssueDialog from '../../components/credentials/CredentialIssueDialog';
import CredentialRevokeDialog from '../../components/credentials/CredentialRevokeDialog';

import clinicalProfileService from '../../services/clinical/clinicalProfileService';
import emergencyCredentialService from '../../services/credentials/emergencyCredentialService';

// =====================================================================================
// Constants

const MAX_ACTIVE_CREDENTIALS = 2;

// =====================================================================================
// Error Message

function getErrorMessage(error, fallback) {

    return error.response?.data?.error
        || error.response?.data?.message
        || fallback;

}

// =====================================================================================
// Main Component

function EmployeeCredentialsPage() {

    // Authentication Context

    const {
        user,
        activeMembership
    } = useAuth();

    const companyId = activeMembership.company_id;

    const fullName = `${user.nome} ${user.sobrenome}`;

    // =================================================================================
    // References

    const mountedRef = useRef(false);
    const operationLockRef = useRef(false);

    // =================================================================================
    // States

    const [credentials, setCredentials] = useState([]);
    const [clinicalStatus, setClinicalStatus] = useState(null);

    const [isLoading, setIsLoading] = useState(true);
    const [loadError, setLoadError] = useState(null);
    const [reloadVersion, setReloadVersion] = useState(0);

    const [isIssuing, setIsIssuing] = useState(false);
    const [isRevoking, setIsRevoking] = useState(false);

    const [issuedCredential, setIssuedCredential] = useState(null);
    const [selectedCredential, setSelectedCredential] = useState(null);

    // =================================================================================
    // Component Lifecycle

    useEffect(() => {

        mountedRef.current = true;

        return () => {

            mountedRef.current = false;

        };

    }, []);

    // =================================================================================
    // Load Credentials and Clinical Status

    useEffect(() => {

        const controller = new AbortController();

        async function loadPageData() {

            try {

                const [credentialList, status] = await Promise.all([

                    emergencyCredentialService.list(
                        companyId,
                        controller.signal
                    ),

                    clinicalProfileService.getStatus(
                        controller.signal
                    )

                ]);

                if (controller.signal.aborted) {

                    return;

                }

                setCredentials(credentialList);
                setClinicalStatus(status);
                setLoadError(null);

            } catch (error) {

                if (controller.signal.aborted) {

                    return;

                }

                setLoadError(
                    getErrorMessage(
                        error,
                        'Não foi possível carregar suas credenciais.'
                    )
                );

            } finally {

                if (!controller.signal.aborted) {

                    setIsLoading(false);

                }

            }

        }

        loadPageData();

        return () => controller.abort();

    }, [companyId, reloadVersion]);

    // =================================================================================
    // Derived States

    const activeCredentials = credentials.filter(
        credential => credential.status === 'active'
    );

    const activeCount = activeCredentials.length;

    const availableSlots = Math.max(
        0,
        MAX_ACTIVE_CREDENTIALS - activeCount
    );

    const isEligible =
        clinicalStatus?.credential_eligible === true;

    const isBusy = isIssuing || isRevoking;

    const canIssue =
        !isLoading
        && !loadError
        && !isBusy
        && !issuedCredential
        && !selectedCredential
        && isEligible
        && availableSlots > 0;

    // =================================================================================
    // Reload Page Data

    function reloadPageData() {

        if (!mountedRef.current) {

            return;

        }

        setIsLoading(true);
        setLoadError(null);

        setReloadVersion(previous => previous + 1);

    }

    // =================================================================================
    // Issue Emergency Credential

    async function handleIssueCredential() {

        if (!canIssue || operationLockRef.current) {

            return;

        }

        operationLockRef.current = true;

        setIsIssuing(true);

        try {

            const credential =
                await emergencyCredentialService.issue(
                    companyId
                );

            if (!mountedRef.current) {

                return;

            }

            // Store Only Credential Metadata in the List

            const credentialMetadata = {
                id: credential.id,
                membership_id: credential.membership_id,
                status: credential.status,
                issued_at: credential.issued_at,
                revoked_at: credential.revoked_at
            };

            setCredentials(previous => [

                credentialMetadata,

                ...previous.filter(
                    item => item.id !== credential.id
                )

            ]);

            // Validate Issued QR Code

            if (!credential.qr_code) {

                toast.error(
                    'A credencial foi emitida, mas o QR Code não está disponível. Revogue-a antes de emitir outra.'
                );

                reloadPageData();

                return;

            }

            // Display Original QR Code Temporarily

            setIssuedCredential(credential);

            toast.success(
                'Credencial emergencial emitida com sucesso!'
            );

        } catch (error) {

            if (!mountedRef.current) {

                return;

            }

            toast.error(
                getErrorMessage(
                    error,
                    'Não foi possível confirmar a emissão. Consulte suas credenciais antes de tentar novamente.'
                )
            );

            // Reconcile State After an Uncertain Operation

            reloadPageData();

        } finally {

            operationLockRef.current = false;

            if (mountedRef.current) {

                setIsIssuing(false);

            }

        }

    }

    // =================================================================================
    // Close Issued Credential Dialog

    function handleCloseIssuedCredential() {

        setIssuedCredential(null);

        reloadPageData();

    }

    // =================================================================================
    // Open Revocation Dialog

    function handleSelectCredential(credential) {

        if (isBusy || operationLockRef.current) {

            return;

        }

        setSelectedCredential(credential);

    }

    // =================================================================================
    // Revoke Emergency Credential

    async function handleRevokeCredential(credentialId) {

        if (
            isBusy
            || operationLockRef.current
            || selectedCredential?.id !== credentialId
        ) {

            return;

        }

        operationLockRef.current = true;

        setIsRevoking(true);

        try {

            const revokedCredential =
                await emergencyCredentialService.revoke(
                    companyId,
                    credentialId
                );

            if (!mountedRef.current) {

                return;

            }

            // Update Credential Metadata

            setCredentials(previous =>

                previous.map(credential =>

                    credential.id === credentialId

                        ? {
                            ...credential,
                            status: revokedCredential.status,
                            revoked_at: revokedCredential.revoked_at
                        }

                        : credential

                )

            );

            setSelectedCredential(null);

            toast.success(
                'Credencial revogada com sucesso!'
            );

            reloadPageData();

        } catch (error) {

            if (!mountedRef.current) {

                return;

            }

            toast.error(
                getErrorMessage(
                    error,
                    'Não foi possível confirmar a revogação. Consulte o status atualizado da credencial.'
                )
            );

            setSelectedCredential(null);

            reloadPageData();

        } finally {

            operationLockRef.current = false;

            if (mountedRef.current) {

                setIsRevoking(false);

            }

        }

    }

    // =================================================================================
    // Page Content

    return (

        <div className="space-y-8">

            {/* Page Header */}

            <section>

                <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-muted">

                    Área do colaborador

                </p>

                <div className="flex flex-wrap items-center justify-between gap-4">

                    <div className="flex items-center gap-4">

                        <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-brand-navy text-white">

                            <IdCard size={28} aria-hidden="true" />

                        </div>

                        <div>

                            <h1 className="text-2xl font-bold text-brand-navy sm:text-3xl">

                                Minhas credenciais

                            </h1>

                            <p className="mt-1 text-sm text-muted">

                                Gerencie seus crachás emergenciais
                                e proteja sua segurança.

                            </p>

                        </div>

                    </div>

                    <Button
                        variant="secondary"
                        disabled={isLoading || isBusy}
                        onClick={reloadPageData}
                        className="text-sm"
                    >

                        <RefreshCw
                            size={17}
                            className={isLoading ? 'animate-spin' : ''}
                            aria-hidden="true"
                        />

                        Atualizar

                    </Button>

                </div>

            </section>

            {/* Loading State */}

            {isLoading ? (

                <section
                    role="status"
                    className="flex min-h-72 flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white p-8 shadow-sm"
                >

                    <LoaderCircle
                        size={36}
                        className="animate-spin text-brand-teal"
                        aria-hidden="true"
                    />

                    <p className="mt-4 font-semibold text-brand-navy">

                        Carregando suas credenciais...

                    </p>

                    <p className="mt-2 text-sm text-muted">

                        Aguarde enquanto consultamos suas informações.

                    </p>

                </section>

            ) : loadError ? (

                /* Error State */

                <section
                    role="alert"
                    className="flex flex-col items-center rounded-2xl border border-red-200 bg-white p-8 text-center shadow-sm"
                >

                    <AlertCircle
                        size={38}
                        className="text-red-600"
                        aria-hidden="true"
                    />

                    <h2 className="mt-4 text-lg font-semibold text-brand-navy">

                        Não foi possível carregar as informações

                    </h2>

                    <p className="mt-2 text-sm text-muted">

                        {loadError}

                    </p>

                    <Button
                        onClick={reloadPageData}
                        className="mt-5 text-sm"
                    >

                        <RefreshCw size={17} aria-hidden="true" />

                        Tentar novamente

                    </Button>

                </section>

            ) : (

                <>

                    {/* Clinical Eligibility */}

                    <section className={`rounded-2xl border p-5 sm:p-6 ${isEligible
                            ? 'border-emerald-200 bg-emerald-50/70'
                            : 'border-amber-200 bg-amber-50/70'
                        }`}>

                        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">

                            <div className={`flex size-12 shrink-0 items-center justify-center rounded-xl ${isEligible
                                    ? 'bg-emerald-100 text-emerald-700'
                                    : 'bg-amber-100 text-amber-700'
                                }`}>

                                {isEligible ? (

                                    <CheckCircle2
                                        size={25}
                                        aria-hidden="true"
                                    />

                                ) : (

                                    <HeartPulse
                                        size={25}
                                        aria-hidden="true"
                                    />

                                )}

                            </div>

                            <div className="flex-1">

                                <h2 className="font-semibold text-brand-navy">

                                    {isEligible
                                        ? 'Ficha clínica completa'
                                        : clinicalStatus?.clinical_profile_complete
                                            ? 'Emissão indisponível'
                                            : clinicalStatus?.clinical_profile_exists
                                                ? 'Ficha clínica incompleta'
                                                : 'Ficha clínica não cadastrada'
                                    }

                                </h2>

                                <p className="mt-1 text-sm leading-relaxed text-slate-600">

                                    {isEligible
                                        ? 'Você está apto a emitir suas credenciais emergenciais.'
                                        : clinicalStatus?.clinical_profile_complete
                                            ? 'Não foi possível confirmar sua elegibilidade para emissão.'
                                            : 'Complete sua ficha clínica para habilitar a emissão de credenciais.'
                                    }

                                </p>

                            </div>

                            {!isEligible && (

                                <Button
                                    to="/employee/clinical-profile"
                                    variant="secondary"
                                    className="shrink-0 text-sm"
                                >

                                    Acessar ficha clínica

                                </Button>

                            )}

                        </div>

                    </section>

                    {/* Credential Overview */}

                    <section
                        aria-label="Resumo das credenciais"
                        className="grid grid-cols-1 gap-4 sm:grid-cols-2"
                    >

                        {/* Active Credentials Counter */}

                        <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">

                            <div className="flex items-center justify-between gap-3">

                                <p className="text-sm font-medium text-muted">

                                    Credenciais ativas

                                </p>

                                <ShieldCheck
                                    size={23}
                                    className="text-brand-teal"
                                    aria-hidden="true"
                                />

                            </div>

                            <div className="mt-3 flex items-baseline gap-2">

                                <span className="text-3xl font-bold text-brand-navy">

                                    {activeCount}

                                </span>

                                <span className="text-lg text-muted">

                                    / {MAX_ACTIVE_CREDENTIALS}

                                </span>

                            </div>

                            <div
                                role="progressbar"
                                aria-label="Credenciais ativas"
                                aria-valuemin={0}
                                aria-valuemax={MAX_ACTIVE_CREDENTIALS}
                                aria-valuenow={Math.min(
                                    activeCount,
                                    MAX_ACTIVE_CREDENTIALS
                                )}
                                className="mt-4 h-2 overflow-hidden rounded-full bg-slate-100"
                            >

                                <div
                                    className="h-full rounded-full bg-brand-teal transition-all"
                                    style={{
                                        width: `${Math.min(
                                            activeCount / MAX_ACTIVE_CREDENTIALS * 100,
                                            100
                                        )}%`
                                    }}
                                />

                            </div>

                            <p className="mt-3 text-xs text-muted">

                                Limite de duas credenciais por vínculo empresarial.

                            </p>

                        </article>

                        {/* Available Credentials Counter */}

                        <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">

                            <div className="flex items-center justify-between gap-3">

                                <p className="text-sm font-medium text-muted">

                                    Vagas para novas credenciais

                                </p>

                                <IdCard
                                    size={23}
                                    className="text-brand-navy"
                                    aria-hidden="true"
                                />

                            </div>

                            <p className="mt-3 text-3xl font-bold text-brand-navy">

                                {availableSlots}

                            </p>

                            <p className="mt-4 text-xs leading-relaxed text-muted">

                                {activeMembership.company_name}

                            </p>

                            <p className="mt-2 text-xs leading-relaxed text-muted">

                                {availableSlots === 0
                                    ? 'Revogue uma credencial para liberar uma nova emissão.'
                                    : !isEligible
                                        ? 'A emissão depende da sua elegibilidade clínica.'
                                        : 'Você pode utilizar uma credencial principal e outra de reserva.'
                                }

                            </p>

                        </article>

                    </section>

                    {/* Emergency Credentials */}

                    <section aria-labelledby="active-credentials-title">

                        <div className="mb-5">

                            <h2
                                id="active-credentials-title"
                                className="text-xl font-bold text-brand-navy"
                            >

                                Credenciais emergenciais

                            </h2>

                            <p className="mt-1 text-sm text-muted">

                                Gerencie suas credenciais ativas
                                ou emita um novo crachá.

                            </p>

                        </div>

                        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

                            {/* Active Credential Cards */}

                            {activeCredentials.map(credential => (

                                <CredentialCard
                                    key={credential.id}
                                    credential={credential}
                                    onRevoke={handleSelectCredential}
                                    disabled={isBusy}
                                />

                            ))}

                            {/* Available Credential Slots */}

                            {Array.from(
                                { length: availableSlots },
                                (_, index) => (

                                    <article
                                        key={`available-slot-${index}`}
                                        className="flex min-h-80 flex-col rounded-2xl border-2 border-dashed border-slate-200 bg-white p-5"
                                    >

                                        <div className="flex flex-1 flex-col items-center justify-center py-6 text-center">

                                            <div className="flex size-16 items-center justify-center rounded-full bg-brand-teal/10 text-brand-teal">

                                                <Plus
                                                    size={32}
                                                    aria-hidden="true"
                                                />

                                            </div>

                                            <h3 className="mt-5 text-lg font-semibold text-brand-navy">

                                                Nova credencial

                                            </h3>

                                            <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted">

                                                Emita um crachá digital
                                                com QR Code exclusivo
                                                para situações emergenciais.

                                            </p>

                                            {!isEligible && (

                                                <p className="mt-3 text-xs font-medium text-amber-700">

                                                    Emissão bloqueada pela
                                                    elegibilidade clínica.

                                                </p>

                                            )}

                                        </div>

                                        <Button
                                            disabled={!canIssue}
                                            onClick={handleIssueCredential}
                                            className="w-full text-sm"
                                        >

                                            {isIssuing ? (

                                                <LoaderCircle
                                                    size={18}
                                                    className="animate-spin"
                                                    aria-hidden="true"
                                                />

                                            ) : (

                                                <Plus
                                                    size={18}
                                                    aria-hidden="true"
                                                />

                                            )}

                                            {isIssuing
                                                ? 'Emitindo credencial...'
                                                : 'Emitir credencial'
                                            }

                                        </Button>

                                    </article>

                                )
                            )}

                        </div>

                    </section>

                    {/* Credential Security Information */}

                    <section className="flex items-start gap-3 rounded-2xl border border-blue-100 bg-blue-50/60 p-5">

                        <Info
                            size={22}
                            className="mt-0.5 shrink-0 text-brand-navy"
                            aria-hidden="true"
                        />

                        <div>

                            <h2 className="text-sm font-semibold text-brand-navy">

                                Segurança das suas credenciais

                            </h2>

                            <p className="mt-2 text-sm leading-relaxed text-slate-600">

                                O QR Code original é disponibilizado
                                somente no momento da emissão.
                                Baixe ou imprima seu crachá e
                                guarde-o em um local seguro.

                            </p>

                            <p className="mt-2 text-sm leading-relaxed text-slate-600">

                                Em caso de perda ou compartilhamento
                                indevido, revogue a credencial
                                correspondente e emita uma nova.

                            </p>

                        </div>

                    </section>

                    {/* Revoked Credentials History */}

                    <CredentialHistory
                        credentials={credentials}
                    />

                </>

            )}

            {/* Issued Credential Dialog */}

            {issuedCredential && (

                <CredentialIssueDialog
                    key={issuedCredential.id}
                    credential={issuedCredential}
                    fullName={fullName}
                    role={activeMembership.role}
                    position={activeMembership.cargo || 'Não informado'}
                    companyName={activeMembership.company_name}
                    onClose={handleCloseIssuedCredential}
                />

            )}

            {/* Credential Revocation Dialog */}

            {selectedCredential && (

                <CredentialRevokeDialog
                    key={selectedCredential.id}
                    credential={selectedCredential}
                    isRevoking={isRevoking}
                    onConfirm={handleRevokeCredential}
                    onClose={() => setSelectedCredential(null)}
                />

            )}

        </div>

    );

}

// =====================================================================================
// Export

export default EmployeeCredentialsPage;
