// =====================================================================================
// Imports

import { useEffect, useState } from 'react';

import {
    Mail,
    Plus,
    Copy,
    Check,
    LoaderCircle
} from 'lucide-react';

import useAuth from '../../hooks/useAuth';

import invitationsService from '../../services/invitations/invitationsService';

import Button from '../../components/ui/Button';

// =====================================================================================
// Status Configuration

const invitationStatuses = {

    pending: {
        label: 'Pendente',
        className: 'bg-amber-100 text-amber-700'
    },

    accepted: {
        label: 'Aceito',
        className: 'bg-emerald-100 text-emerald-700'
    },

    expired: {
        label: 'Expirado',
        className: 'bg-gray-100 text-gray-600'
    },

    declined: {
        label: 'Recusado',
        className: 'bg-red-100 text-red-700'
    },

    cancelled: {
        label: 'Cancelado',
        className: 'bg-gray-100 text-gray-600'
    }

};

// =====================================================================================
// Main Component

function AdminInvitationsPage() {

    const { activeMembership } = useAuth();

    const companyId = activeMembership.company_id;

    // States

    const [invitations, setInvitations] = useState([]);

    const [email, setEmail] = useState('');
    const [cargo, setCargo] = useState('');

    const [isLoading, setIsLoading] = useState(true);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const [error, setError] = useState(null);
    const [formError, setFormError] = useState(null);

    const [invitationLink, setInvitationLink] = useState('');
    const [copied, setCopied] = useState(false);

    const [reloadKey, setReloadKey] = useState(0);

    // =================================================================================
    // Load Invitations

    useEffect(() => {

        const controller = new AbortController();

        async function loadInvitations() {

            setIsLoading(true);
            setError(null);

            try {

                const data = await invitationsService.list(
                    companyId,
                    controller.signal
                );

                if (controller.signal.aborted) return;

                setInvitations(data);

            } catch {

                if (controller.signal.aborted) return;

                setError('Não foi possível consultar os convites.');

            } finally {

                if (!controller.signal.aborted) {
                    setIsLoading(false);
                }

            }
        }

        loadInvitations();

        return () => controller.abort();

    }, [companyId, reloadKey]);

    // =================================================================================
    // Create Invitation

    async function handleSubmit(event) {

        event.preventDefault();

        if (isSubmitting) return;

        setIsSubmitting(true);
        setFormError(null);
        setInvitationLink('');
        setCopied(false);

        try {

            const invitationData = {
                email: email.trim().toLowerCase()
            };

            if (cargo.trim()) {
                invitationData.cargo = cargo.trim();
            }

            const invitation = await invitationsService.create(
                companyId,
                invitationData
            );

            const url = new URL(
                '/register/invitation',
                window.location.origin
            );

            url.searchParams.set('token', invitation.token);

            setInvitationLink(url.toString());

            setEmail('');
            setCargo('');

            setReloadKey(value => value + 1);

        } catch (error) {

            setFormError(
                error.response?.data?.error ||
                'Não foi possível criar o convite.'
            );

        } finally {

            setIsSubmitting(false);

        }
    }

    // =================================================================================
    // Copy Invitation Link

    async function handleCopy() {

        try {

            await navigator.clipboard.writeText(invitationLink);

            setCopied(true);

        } catch {

            setFormError(
                'Não foi possível copiar automaticamente. Selecione e copie o link manualmente.'
            );

        }
    }

    // =================================================================================
    // Page Content

    return (

        <div className="space-y-6">

            {/* Page Header */}

            <section>

                <h1 className="text-3xl font-extrabold">
                    Convites
                </h1>

                <p className="mt-2 text-muted">
                    Convide novos colaboradores e acompanhe seus convites.
                </p>

            </section>

            {/* Create Invitation */}

            <section className="rounded-2xl border border-border bg-surface p-6 shadow-sm">

                <h2 className="flex items-center gap-3 text-xl font-bold">

                    <Mail className="text-brand-teal" />

                    Novo convite

                </h2>

                <p className="mt-2 text-sm text-muted">
                    Gere um convite de acesso válido por 24 horas.
                </p>

                <form
                    onSubmit={handleSubmit}
                    className="mt-6 grid items-end gap-4 lg:grid-cols-[1fr_1fr_auto]"
                >

                    {/* Email */}

                    <div>

                        <label
                            htmlFor="invitation-email"
                            className="mb-2 block text-sm font-semibold"
                        >
                            E-mail do colaborador *
                        </label>

                        <input
                            id="invitation-email"
                            type="email"
                            required
                            maxLength={255}
                            value={email}
                            onChange={event => setEmail(event.target.value)}
                            placeholder="colaborador@empresa.com.br"
                            className="w-full rounded-lg border border-border px-4 py-3 text-sm outline-none focus:border-brand-teal"
                        />

                    </div>

                    {/* Position */}

                    <div>

                        <label
                            htmlFor="invitation-position"
                            className="mb-2 block text-sm font-semibold"
                        >
                            Cargo
                        </label>

                        <input
                            id="invitation-position"
                            type="text"
                            maxLength={100}
                            value={cargo}
                            onChange={event => setCargo(event.target.value)}
                            placeholder="Ex.: Técnico de manutenção"
                            className="w-full rounded-lg border border-border px-4 py-3 text-sm outline-none focus:border-brand-teal"
                        />

                    </div>

                    <Button
                        type="submit"
                        isLoading={isSubmitting}
                    >

                        <Plus size={18} />

                        Gerar convite

                    </Button>

                </form>

                {/* Form Error */}

                {formError && (

                    <p
                        role="alert"
                        className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-danger"
                    >
                        {formError}
                    </p>

                )}

                {/* Generated Invitation */}

                {invitationLink && (

                    <div className="mt-6 rounded-xl border border-brand-teal/30 bg-brand-teal/5 p-5">

                        <p className="flex items-center gap-2 font-semibold text-success">

                            <Check size={20} />

                            Convite criado com sucesso!

                        </p>

                        <p className="mt-2 text-sm text-muted">
                            Copie o link e encaminhe ao colaborador. O link não será exibido novamente após sair desta página.
                        </p>

                        <div className="mt-4 flex flex-col gap-3 sm:flex-row">

                            <input
                                aria-label="Link do convite"
                                readOnly
                                value={invitationLink}
                                onFocus={event => event.target.select()}
                                className="min-w-0 flex-1 rounded-lg border border-border bg-surface px-3 py-2 text-sm"
                            />

                            <Button
                                variant="secondary"
                                onClick={handleCopy}
                                className="text-sm"
                            >

                                {copied
                                    ? <Check size={16} />
                                    : <Copy size={16} />
                                }

                                {copied ? 'Copiado!' : 'Copiar link'}

                            </Button>

                        </div>

                    </div>

                )}

            </section>

            {/* Invitations List */}

            <section className="rounded-2xl border border-border bg-surface p-6 shadow-sm">

                <h2 className="text-xl font-bold">
                    Histórico de convites
                </h2>

                {isLoading ? (

                    <div className="flex justify-center py-12">

                        <LoaderCircle
                            size={30}
                            className="animate-spin text-brand-teal"
                        />

                    </div>

                ) : error ? (

                    <div className="py-10 text-center">

                        <p className="text-danger">
                            {error}
                        </p>

                        <Button
                            className="mt-4"
                            onClick={() => setReloadKey(value => value + 1)}
                        >
                            Tentar novamente
                        </Button>

                    </div>

                ) : invitations.length === 0 ? (

                    <div className="py-12 text-center">

                        <Mail
                            size={40}
                            className="mx-auto text-brand-teal"
                        />

                        <p className="mt-4 font-semibold">
                            Nenhum convite criado
                        </p>

                    </div>

                ) : (

                    <div className="mt-6 overflow-x-auto">

                        <table className="w-full min-w-[650px] text-left text-sm">

                            <thead className="bg-background">

                                <tr>

                                    <th className="px-4 py-3">
                                        E-mail
                                    </th>

                                    <th className="px-4 py-3">
                                        Cargo
                                    </th>

                                    <th className="px-4 py-3">
                                        Status
                                    </th>

                                    <th className="px-4 py-3">
                                        Expiração
                                    </th>

                                </tr>

                            </thead>

                            <tbody className="divide-y divide-border">

                                {invitations.map(invitation => {

                                    const status = invitationStatuses[
                                        invitation.status
                                    ] || {
                                        label: invitation.status,
                                        className: 'bg-gray-100 text-gray-600'
                                    };

                                    return (

                                        <tr key={invitation.id}>

                                            <td className="px-4 py-4 font-medium">
                                                {invitation.email}
                                            </td>

                                            <td className="px-4 py-4">
                                                {invitation.cargo || 'Não informado'}
                                            </td>

                                            <td className="px-4 py-4">

                                                <span className={`
                                                    rounded-full px-3 py-1
                                                    text-xs font-medium
                                                    ${status.className}
                                                `}>

                                                    {status.label}

                                                </span>

                                            </td>

                                            <td className="px-4 py-4 text-muted">

                                                {new Date(
                                                    invitation.expires_at
                                                ).toLocaleString('pt-BR')}

                                            </td>

                                        </tr>

                                    );
                                })}

                            </tbody>

                        </table>

                    </div>

                )}

            </section>

        </div>
    );
}

// =====================================================================================
// Export

export default AdminInvitationsPage;