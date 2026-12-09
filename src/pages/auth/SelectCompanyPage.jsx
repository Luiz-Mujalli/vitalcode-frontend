// =====================================================================================
// Imports

import {
    Navigate,
    useNavigate
} from 'react-router-dom';

import {
    Building2,
    ShieldCheck,
    UserRound,
    ArrowRight,
    LogOut,
    Mail
} from 'lucide-react';

import Logo from '../../components/common/Logo';
import Button from '../../components/ui/Button';

import useAuth from '../../hooks/useAuth';

import getAuthenticatedRoute from '../../utils/getAuthenticatedRoute';

// =====================================================================================
// Main Component

function SelectCompanyPage() {

    // Authentication Context

    const {
        user,
        memberships,
        activeMembership,
        selectMembership,
        logout
    } = useAuth();

    // Navigation

    const navigate = useNavigate();

    // =================================================================================
    // Membership Selection

    function handleSelectMembership(membershipId) {

        const membership = selectMembership(membershipId);

        if (!membership) {
            return;
        }

        navigate(
            getAuthenticatedRoute(memberships, membership),
            { replace: true }
        );

    }

    // =================================================================================
    // Membership Validation

    if (memberships.length <= 1) {

        return (

            <Navigate
                to={getAuthenticatedRoute(
                    memberships,
                    activeMembership
                )}
                replace
            />

        );

    }

    // =================================================================================
    // Page Content

    return (

        <main className="relative isolate flex min-h-screen flex-col overflow-hidden bg-background">

            {/* Decorative Background */}

            <svg
                aria-hidden="true"
                viewBox="0 0 700 600"
                preserveAspectRatio="xMaxYMax meet"
                className="pointer-events-none absolute right-0 bottom-0 h-[75%] w-[75%] text-brand-teal"
            >

                <path
                    d="M-100 680 Q400 400 700 0"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="80"
                    opacity="0.035"
                />

                <path
                    d="M0 680 Q450 450 700 140"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="60"
                    opacity="0.055"
                />

                <path
                    d="M150 680 Q500 500 700 280"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="40"
                    opacity="0.075"
                />

            </svg>

            {/* Header */}

            <header className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-6 py-6 vc-fade-down">

                <Logo size="w-28 sm:w-36" />

                <button
                    type="button"
                    onClick={logout}
                    className="flex cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-muted transition-colors hover:bg-brand-navy/5 hover:text-brand-navy focus-visible:outline-2 focus-visible:outline-brand-teal"
                >

                    <LogOut size={18} />

                    <span className="hidden sm:inline">

                        Sair da plataforma

                    </span>

                    <span className="sm:hidden">

                        Sair

                    </span>

                </button>

            </header>

            {/* Content Container */}

            <section className="relative z-10 mx-auto flex w-full max-w-2xl flex-1 flex-col justify-center px-6 py-12">

                {/* Page Header */}

                <div className="mb-10 flex flex-col items-center text-center vc-fade-in">

                    <div className="mb-6 flex size-16 items-center justify-center rounded-2xl bg-brand-gradient text-white shadow-lg">

                        <Building2 size={32} />

                    </div>

                    <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-muted">

                        Seleção empresarial

                    </p>

                    <h1 className="text-3xl font-extrabold sm:text-4xl">

                        Bem-vindo,{' '}

                        <span className="text-brand-teal">

                            {user.nome}!

                        </span>

                    </h1>

                    <p className="mt-4 max-w-md leading-relaxed text-muted">

                        Você possui mais de um vínculo empresarial.
                        Selecione a empresa que deseja acessar neste momento.

                    </p>

                </div>

                {/* Membership List */}

                <div className="flex flex-col gap-4">

                    {memberships.map((membership, index) => {

                        const isAdmin =
                            membership.role === 'admin';

                        const RoleIcon =
                            isAdmin ? ShieldCheck : UserRound;

                        const roleLabel =
                            isAdmin
                                ? 'Administrador'
                                : 'Colaborador';

                        return (

                            <div
                                key={membership.id}
                                className="vc-fade-up"
                                style={{ animationDelay: `${Math.min(index, 4) * 80}ms` }}
                            >
                                <button
                                    type="button"
                                    onClick={() =>
                                        handleSelectMembership(
                                            membership.id
                                        )
                                    }
                                    className="group flex w-full cursor-pointer items-center gap-4 rounded-2xl border border-border bg-surface p-5 text-left shadow-sm transition-all hover:-translate-y-0.5 hover:border-brand-teal hover:shadow-md focus-visible:outline-2 focus-visible:outline-brand-teal sm:gap-5 sm:p-6"
                                >

                                    {/* Company Icon */}

                                    <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-brand-teal/10 text-brand-teal sm:size-16">

                                        <Building2 size={28} />

                                    </div>

                                    {/* Company Information */}

                                    <div className="min-w-0 flex-1">

                                        <h2 className="wrap-break-word text-base font-bold text-brand-navy sm:text-lg">

                                            {membership.company_name}

                                        </h2>

                                        <div className="mt-2 flex items-center gap-2 text-sm text-muted">

                                            <RoleIcon
                                                size={16}
                                                className="shrink-0 text-brand-teal"
                                            />

                                            {roleLabel}

                                        </div>

                                    </div>

                                    {/* Navigation Icon */}

                                    <ArrowRight
                                        size={22}
                                        className="shrink-0 text-brand-teal transition-transform group-hover:translate-x-1"
                                    />

                                </button>
                            </div>

                        );

                    })}

                </div>

                {/* Personal Invitations */}

                <div className="mt-8 border-t border-border pt-6 text-center vc-fade-in">

                    <p className="mb-4 text-sm text-muted">

                        Recebeu um novo convite empresarial?

                    </p>

                    <Button
                        to="/my-invitations"
                        variant="secondary"
                        className="w-full sm:w-auto"
                    >

                        <Mail size={18} />

                        Consultar meus convites

                    </Button>

                </div>

                {/* Security Information */}

                <div className="mt-8 flex items-center justify-center gap-2 text-center text-xs text-muted">

                    <ShieldCheck
                        size={18}
                        className="shrink-0 text-brand-teal"
                    />

                    <p>

                        Seus acessos são protegidos e vinculados a cada empresa.

                    </p>

                </div>

            </section>

        </main>

    );

}

// =====================================================================================
// Export

export default SelectCompanyPage;