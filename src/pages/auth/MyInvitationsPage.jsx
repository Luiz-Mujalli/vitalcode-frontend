// =====================================================================================
// Imports

import { useEffect, useState } from 'react';

import { Navigate } from 'react-router-dom';

import { toast } from 'sonner';

import {
    Mail,
    MailCheck,
    MailOpen,
    Building2,
    User,
    Clock,
    Check,
    X,
    ArrowLeft,
    LogOut,
    RefreshCw,
    LoaderCircle,
    CircleAlert
} from 'lucide-react';

import Logo from '../../components/common/Logo';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';

import useAuth from '../../hooks/useAuth';

import invitationsService from '../../services/invitations/invitationsService';

import getAuthenticatedRoute from '../../utils/getAuthenticatedRoute';

// =====================================================================================
// Date Formatter

function formatDate(value) {

    if (!value) {
        return 'Não informado';
    }

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) {
        return 'Não informado';
    }

    return new Intl.DateTimeFormat('pt-BR', {
        dateStyle: 'short',
        timeStyle: 'short',
        timeZone: 'America/Sao_Paulo'
    }).format(date);

}

// =====================================================================================
// Main Component

function MyInvitationsPage() {

    // Authentication Context

    const {
        user,
        memberships,
        activeMembership,
        refreshSession,
        clearActiveMembership,
        logout
    } = useAuth();

    // States

    const [invitations, setInvitations] = useState([]);

    const [isLoading, setIsLoading] = useState(true);

    const [loadError, setLoadError] = useState(null);

    const [reloadKey, setReloadKey] = useState(0);

    const [pendingAction, setPendingAction] = useState(null);

    const [isProcessing, setIsProcessing] = useState(false);

    const [sessionRefreshRequired, setSessionRefreshRequired] =
        useState(false);

    const [shouldRedirect, setShouldRedirect] = useState(false);

    // Authenticated Destination

    const authenticatedRoute = getAuthenticatedRoute(
        memberships,
        activeMembership
    );

    // =================================================================================
    // Load Invitations

    useEffect(() => {

        const controller = new AbortController();

        async function loadInvitations() {

            try {

                const data =
                    await invitationsService.listMyInvitations(
                        controller.signal
                    );

                if (!controller.signal.aborted) {

                    setInvitations(data);
                    setLoadError(null);

                }

            } catch (error) {

                if (controller.signal.aborted) {
                    return;
                }

                setLoadError(
                    error.response?.data?.error ??
                    'Não foi possível consultar seus convites.'
                );

            } finally {

                if (!controller.signal.aborted) {
                    setIsLoading(false);
                }

            }

        }

        loadInvitations();

        return () => controller.abort();

    }, [reloadKey]);

    // =================================================================================
    // Reload Invitations

    function handleReload() {

        setIsLoading(true);
        setLoadError(null);

        setReloadKey(previous => previous + 1);

    }

    // =================================================================================
    // Select Invitation Action

    function handleSelectAction(invitation, type) {

        setPendingAction({
            invitation,
            type
        });

    }

    // =================================================================================
    // Synchronize Session

    async function synchronizeSession() {

        const data = await refreshSession();

        if (!data) {

            throw new Error(
                'Não foi possível recuperar a sessão.'
            );

        }

        // Allow the user to choose the desired company
        // when multiple memberships are available.

        if (data.memberships.length > 1) {
            clearActiveMembership();
        }

        setSessionRefreshRequired(false);

        setShouldRedirect(true);

    }

    // =================================================================================
    // Retry Session Synchronization

    async function handleRetrySession() {

        setIsProcessing(true);

        try {

            await synchronizeSession();

        } catch {

            toast.error(
                'Não foi possível atualizar sua sessão. Tente novamente.'
            );

        } finally {

            setIsProcessing(false);

        }

    }

    // =================================================================================
    // Confirm Invitation Action

    async function handleConfirmAction() {

        if (!pendingAction || isProcessing) {
            return;
        }

        const { invitation, type } = pendingAction;

        const isAccepting = type === 'accept';

        setIsProcessing(true);

        try {

            // Accept or Decline Invitation

            if (isAccepting) {

                await invitationsService.acceptInvitation(
                    invitation.id
                );

            } else {

                await invitationsService.declineInvitation(
                    invitation.id
                );

            }

            // Remove Processed Invitation

            setInvitations(previous =>
                previous.filter(
                    item => item.id !== invitation.id
                )
            );

            setPendingAction(null);

            // Declined Invitation

            if (!isAccepting) {

                toast.success(
                    'Convite recusado com sucesso.'
                );

                handleReload();

                return;

            }

            // Accepted Invitation

            toast.success(
                'Convite aceito com sucesso!'
            );

            // Session Synchronization

            try {

                await synchronizeSession();

            } catch {

                setSessionRefreshRequired(true);

                toast.warning(
                    'Seu convite foi aceito, mas não foi possível atualizar sua sessão.'
                );

            }

        } catch (error) {

            const status = error.response?.status;

            const message = error.response?.data?.error;

            // Invalid or Unavailable Invitation

            if ([403, 404, 409].includes(status)) {

                toast.error(
                    message ??
                    'Este convite não está mais disponível.'
                );

                setPendingAction(null);

                handleReload();

                return;

            }

            // Rate Limit

            if (status === 429) {

                toast.error(
                    'Muitas solicitações. Aguarde alguns instantes.'
                );

                return;

            }

            // Connection Error

            if (!error.response) {

                toast.error(
                    'Não foi possível confirmar a operação. Atualize seus convites antes de tentar novamente.'
                );

                setPendingAction(null);

                handleReload();

                return;

            }

            // Unexpected Error

            toast.error(
                'Não foi possível concluir a operação.'
            );

        } finally {

            setIsProcessing(false);

        }

    }

    // =================================================================================
    // Authenticated Redirect

    if (shouldRedirect) {

        return (

            <Navigate
                to={authenticatedRoute}
                replace
            />

        );

    }

    // =================================================================================
    // Page Content

    return (

        <main className="min-h-screen bg-background">

            {/* Page Header */}

            <header className="border-b border-border bg-surface">

                <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-4 py-5 sm:px-8">

                    <Logo size="w-24 sm:w-32" />

                    <div className="flex items-center gap-4">

                        {/* Authenticated User */}

                        <div className="hidden items-center gap-3 sm:flex">

                            <div className="flex size-10 items-center justify-center rounded-full bg-brand-teal/10 text-brand-teal">

                                <User size={21} />

                            </div>

                            <div>

                                <p className="text-sm font-semibold text-brand-navy">

                                    {user.nome} {user.sobrenome}

                                </p>

                                <p className="text-xs text-muted">
                                    Minha conta
                                </p>

                            </div>

                        </div>

                        {/* Logout */}

                        <Button
                            variant="secondary"
                            onClick={logout}
                            disabled={isProcessing}
                            className="px-3! sm:px-5!"
                            aria-label="Sair da plataforma"
                        >

                            <LogOut size={18} />

                            <span className="hidden sm:inline">
                                Sair
                            </span>

                        </Button>

                    </div>

                </div>

            </header>

            {/* Main Container */}

            <div className="mx-auto w-full max-w-4xl px-4 py-8 sm:px-8 sm:py-12">

                {/* Page Title */}

                <section className="mb-10 flex items-start gap-4 sm:gap-5">

                    <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-brand-gradient sm:size-16">

                        <Mail size={30} className="text-white" />

                    </div>

                    <div>

                        <h1 className="text-2xl font-extrabold tracking-tight text-brand-navy sm:text-4xl">

                            Meus convites

                        </h1>

                        <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">

                            Consulte e gerencie os convites
                            empresariais recebidos pela sua conta.

                        </p>

                    </div>

                </section>

                {/* Session Synchronization Error */}

                {sessionRefreshRequired && (

                    <Card className="mb-6 border-warning/30!">

                        <div className="flex flex-col gap-4">

                            <div className="flex items-start gap-3">

                                <CircleAlert
                                    size={25}
                                    className="shrink-0 text-warning"
                                />

                                <div>

                                    <h2 className="font-bold text-brand-navy">

                                        Convite aceito

                                    </h2>

                                    <p className="mt-2 text-sm leading-relaxed text-muted">

                                        Seu vínculo foi criado, mas
                                        ainda precisamos atualizar
                                        sua sessão para liberar o acesso.

                                    </p>

                                </div>

                            </div>

                            <Button
                                onClick={handleRetrySession}
                                isLoading={isProcessing}
                            >

                                <RefreshCw size={18} />

                                Atualizar sessão

                            </Button>

                        </div>

                    </Card>

                )}

                {/* Invitations Section Header */}

                <div className="mb-5 flex flex-wrap items-center justify-between gap-3">

                    <div>

                        <h2 className="text-lg font-bold text-brand-navy sm:text-xl">

                            Convites pendentes

                        </h2>

                        {!isLoading && !loadError && (

                            <p className="mt-1 text-sm text-muted">

                                {invitations.length}

                                {' '}

                                {invitations.length === 1
                                    ? 'convite recebido'
                                    : 'convites recebidos'
                                }

                            </p>

                        )}

                    </div>

                    <Button
                        variant="secondary"
                        onClick={handleReload}
                        disabled={
                            isLoading ||
                            isProcessing ||
                            Boolean(pendingAction)
                        }
                        className="px-4! py-2! text-sm"
                    >

                        <RefreshCw
                            size={17}
                            className={
                                isLoading
                                    ? 'animate-spin'
                                    : ''
                            }
                        />

                        Atualizar

                    </Button>

                </div>

                {/* Loading State */}

                {isLoading && (

                    <Card className="flex min-h-56 flex-col items-center justify-center gap-4">

                        <LoaderCircle
                            size={34}
                            className="animate-spin text-brand-teal"
                        />

                        <p
                            role="status"
                            className="text-sm text-muted"
                        >

                            Consultando seus convites...

                        </p>

                    </Card>

                )}

                {/* Error State */}

                {!isLoading && loadError && (

                    <Card className="text-center">

                        <CircleAlert
                            size={36}
                            className="mx-auto mb-4 text-danger"
                        />

                        <h3 className="text-lg font-bold text-brand-navy">

                            Não foi possível carregar os convites

                        </h3>

                        <p
                            role="alert"
                            className="mt-3 text-sm text-muted"
                        >

                            {loadError}

                        </p>

                        <Button
                            onClick={handleReload}
                            className="mt-6"
                        >

                            <RefreshCw size={18} />

                            Tentar novamente

                        </Button>

                    </Card>

                )}

                {/* Empty State */}

                {!isLoading &&
                    !loadError &&
                    invitations.length === 0 && (

                        <Card className="py-12! text-center">

                            <div className="mx-auto mb-5 flex size-20 items-center justify-center rounded-full bg-brand-teal/10">

                                <MailOpen
                                    size={36}
                                    className="text-brand-teal"
                                />

                            </div>

                            <h3 className="text-xl font-bold text-brand-navy">

                                Nenhum convite pendente

                            </h3>

                            <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted">

                                Você não possui convites empresariais
                                disponíveis no momento. Novos convites
                                enviados ao seu e-mail aparecerão aqui.

                            </p>

                        </Card>

                    )}

                {/* Invitations List */}

                {!isLoading && !loadError && (

                    <div className="flex flex-col gap-5">

                        {invitations.map(invitation => (

                            <Card
                                key={invitation.id}
                                className="rounded-2xl! shadow-sm"
                            >

                                {/* Invitation Header */}

                                <div className="flex items-start gap-4">

                                    <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-brand-teal/10 sm:size-14">

                                        <Building2
                                            size={27}
                                            className="text-brand-teal"
                                        />

                                    </div>

                                    <div className="min-w-0 flex-1">

                                        <h3 className="wrap-break-word text-lg font-bold text-brand-navy sm:text-xl">

                                            {invitation.company.nome}

                                        </h3>

                                        <p className="mt-1 text-sm text-muted">

                                            {invitation.cargo ||
                                                'Cargo não informado'}

                                        </p>

                                    </div>

                                    <span className="shrink-0 rounded-full bg-warning/10 px-3 py-1 text-xs font-semibold text-warning">

                                        Pendente

                                    </span>

                                </div>

                                {/* Section Divider */}

                                <div className="my-5 h-px bg-border" />

                                {/* Invitation Information */}

                                <div className="flex flex-col gap-3 text-sm text-muted">

                                    <div className="flex items-center gap-3">

                                        <User
                                            size={18}
                                            className="shrink-0"
                                        />

                                        <p>

                                            <span className="font-medium text-brand-navy">
                                                Convidado por:
                                            </span>

                                            {' '}

                                            {invitation.invited_by
                                                ? `${invitation.invited_by.nome} ${invitation.invited_by.sobrenome}`
                                                : 'Não informado'
                                            }

                                        </p>

                                    </div>

                                    <div className="flex items-center gap-3">

                                        <Clock
                                            size={18}
                                            className="shrink-0"
                                        />

                                        <p>

                                            <span className="font-medium text-brand-navy">
                                                Expira em:
                                            </span>

                                            {' '}

                                            {formatDate(
                                                invitation.expires_at
                                            )}

                                        </p>

                                    </div>

                                </div>

                                {/* Invitation Actions */}

                                <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">

                                    <Button
                                        variant="secondary"
                                        disabled={
                                            isProcessing ||
                                            sessionRefreshRequired ||
                                            Boolean(pendingAction)
                                        }
                                        onClick={() =>
                                            handleSelectAction(
                                                invitation,
                                                'decline'
                                            )
                                        }
                                        className="border-danger! text-danger! hover:bg-danger/5!"
                                    >

                                        <X size={18} />

                                        Recusar convite

                                    </Button>

                                    <Button
                                        disabled={
                                            isProcessing ||
                                            sessionRefreshRequired ||
                                            Boolean(pendingAction)
                                        }
                                        onClick={() =>
                                            handleSelectAction(
                                                invitation,
                                                'accept'
                                            )
                                        }
                                    >

                                        <Check size={18} />

                                        Aceitar convite

                                    </Button>

                                </div>

                                {/* Action Confirmation */}

                                {pendingAction?.invitation.id ===
                                    invitation.id && (

                                        <div
                                            role="region"
                                            aria-label="Confirmação da operação"
                                            className="mt-5 rounded-xl border border-border bg-background p-4 sm:p-5"
                                        >

                                            <div className="flex items-start gap-3">

                                                {pendingAction.type ===
                                                    'accept' ? (

                                                    <MailCheck
                                                        size={24}
                                                        className="shrink-0 text-brand-teal"
                                                    />

                                                ) : (

                                                    <CircleAlert
                                                        size={24}
                                                        className="shrink-0 text-danger"
                                                    />

                                                )}

                                                <div>

                                                    <h4 className="font-bold text-brand-navy">

                                                        {pendingAction.type ===
                                                            'accept'
                                                            ? 'Aceitar este convite?'
                                                            : 'Recusar este convite?'
                                                        }

                                                    </h4>

                                                    <p className="mt-2 text-sm leading-relaxed text-muted">

                                                        {pendingAction.type ===
                                                            'accept'
                                                            ? `Ao confirmar, você ingressará na empresa ${invitation.company.nome}.`
                                                            : `Ao confirmar, você recusará o convite de ${invitation.company.nome}. Caso mude de ideia, será necessário receber um novo convite.`
                                                        }

                                                    </p>

                                                </div>

                                            </div>

                                            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">

                                                <Button
                                                    variant="secondary"
                                                    disabled={isProcessing}
                                                    onClick={() =>
                                                        setPendingAction(null)
                                                    }
                                                >

                                                    Cancelar

                                                </Button>

                                                <Button
                                                    variant={
                                                        pendingAction.type ===
                                                            'accept'
                                                            ? 'primary'
                                                            : 'danger'
                                                    }
                                                    isLoading={isProcessing}
                                                    onClick={handleConfirmAction}
                                                >

                                                    Confirmar

                                                </Button>

                                            </div>

                                        </div>

                                    )}

                            </Card>

                        ))}

                    </div>

                )}

                {/* Return Navigation */}

                <div className="mt-10 flex justify-center">

                    <Button
                        to={authenticatedRoute}
                        variant="secondary"
                        disabled={
                            isProcessing ||
                            sessionRefreshRequired
                        }
                    >

                        <ArrowLeft size={18} />

                        Voltar para minha conta

                    </Button>

                </div>

            </div>

        </main>

    );

}

// =====================================================================================
// Export

export default MyInvitationsPage;