// =====================================================================================
// Imports

import { useEffect, useState } from 'react';

import {
    Users,
    ShieldCheck,
    Clock,
    AlertTriangle,
    ArrowRight,
    Plus,
    Mail,
    LoaderCircle
} from 'lucide-react';

import useAuth from '../../hooks/useAuth';

import employeesService from '../../services/employees/employeesService';
import invitationsService from '../../services/invitations/invitationsService';

import Button from '../../components/ui/Button';

import DashboardStatCard from '../../components/admin/DashboardStatCard';
import ClinicalStatusBadge from '../../components/admin/ClinicalStatusBadge';

// =====================================================================================
// Main Component

function AdminDashboardPage() {

    // Authentication

    const { user, activeMembership } = useAuth();

    const companyId = activeMembership.company_id;

    // States

    const [employees, setEmployees] = useState([]);
    const [invitations, setInvitations] = useState([]);

    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    const [reloadKey, setReloadKey] = useState(0);

    // =================================================================================
    // Load Dashboard Data

    useEffect(() => {

        const controller = new AbortController();

        async function loadDashboard() {

            setIsLoading(true);
            setError(null);

            try {

                const [employeeData, invitationData] =
                    await Promise.all([

                        employeesService.list(
                            companyId,
                            '',
                            controller.signal
                        ),

                        invitationsService.list(
                            companyId,
                            controller.signal
                        )

                    ]);

                if (controller.signal.aborted) return;

                setEmployees(employeeData);
                setInvitations(invitationData);

            } catch {

                if (controller.signal.aborted) return;

                setError(
                    'Não foi possível carregar os dados do painel.'
                );

            } finally {

                if (!controller.signal.aborted) {
                    setIsLoading(false);
                }

            }
        }

        loadDashboard();

        return () => controller.abort();

    }, [companyId, reloadKey]);

    // =================================================================================
    // Dashboard Statistics

    const activeEmployees = employees.filter(
        employee =>
            employee.role === 'employee' &&
            employee.membership_status === 'active'
    );

    const total = activeEmployees.length;

    const completed = activeEmployees.filter(
        employee => employee.clinical_status === 'completed'
    ).length;

    const inProgress = activeEmployees.filter(
        employee => employee.clinical_status === 'in_progress'
    ).length;

    const pending = activeEmployees.filter(
        employee => employee.clinical_status === 'pending'
    ).length;

    function percentage(value) {
        return total > 0
            ? (value / total) * 100
            : 0;
    }

    const completedPercentage = percentage(completed);
    const inProgressPercentage = percentage(inProgress);
    const pendingPercentage = percentage(pending);

    const pendingInvitations = invitations.filter(
        invitation => invitation.status === 'pending'
    ).length;

    const acceptedInvitations = invitations.filter(
        invitation => invitation.status === 'accepted'
    ).length;

    const expiredInvitations = invitations.filter(
        invitation => invitation.status === 'expired'
    ).length;

    const recentEmployees = [...activeEmployees]
        .sort((a, b) => b.membership_id - a.membership_id)
        .slice(0, 5);

    // =================================================================================
    // Chart Configuration

    const chartBackground = total === 0
        ? '#E2E8F0'
        : `conic-gradient(
            #00BDA0 0% ${completedPercentage}%,
            #93C5FD ${completedPercentage}% ${completedPercentage + inProgressPercentage}%,
            #FCA5A5 ${completedPercentage + inProgressPercentage}% 100%
        )`;

    const clinicalSummary = [
        {
            label: 'Concluídas',
            value: completed,
            percentage: completedPercentage,
            color: 'bg-brand-teal'
        },
        {
            label: 'Em andamento',
            value: inProgress,
            percentage: inProgressPercentage,
            color: 'bg-blue-300'
        },
        {
            label: 'Pendentes',
            value: pending,
            percentage: pendingPercentage,
            color: 'bg-red-300'
        }
    ];

    // =================================================================================
    // Loading State

    if (isLoading) {

        return (

            <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4">

                <LoaderCircle
                    size={36}
                    className="animate-spin text-brand-teal"
                />

                <p className="text-sm text-muted">
                    Carregando painel administrativo...
                </p>

            </div>
        );
    }

    // =================================================================================
    // Error State

    if (error) {

        return (

            <div className="rounded-2xl border border-border bg-surface p-10 text-center">

                <p className="text-danger">
                    {error}
                </p>

                <Button
                    className="mt-5"
                    onClick={() => setReloadKey(value => value + 1)}
                >
                    Tentar novamente
                </Button>

            </div>
        );
    }

    // =================================================================================
    // Dashboard Content

    return (

        <div className="space-y-6">

            {/* Welcome Section */}

            <section>

                <h1 className="text-3xl font-extrabold sm:text-4xl">

                    Bem-vindo,{' '}

                    <span className="text-brand-teal">
                        {user.nome}!
                    </span>

                </h1>

                <p className="mt-2 text-sm text-muted sm:text-base">
                    Acompanhe a gestão de saúde e segurança da sua empresa na VitalCode.
                </p>

            </section>

            {/* Statistics */}

            <section className="grid gap-4 sm:grid-cols-2 2xl:grid-cols-4">

                <DashboardStatCard
                    title="Total de colaboradores"
                    value={total}
                    description="Colaboradores ativos"
                    icon={Users}
                />

                <DashboardStatCard
                    title="Fichas clínicas completas"
                    value={completed}
                    description={`${Math.round(completedPercentage)}% do total`}
                    icon={ShieldCheck}
                />

                <DashboardStatCard
                    title="Fichas em andamento"
                    value={inProgress}
                    description={`${Math.round(inProgressPercentage)}% do total`}
                    icon={Clock}
                    color="blue"
                />

                <DashboardStatCard
                    title="Fichas pendentes"
                    value={pending}
                    description={`${Math.round(pendingPercentage)}% do total`}
                    icon={AlertTriangle}
                    color="red"
                />

            </section>

            {/* Clinical Overview and Invitations */}

            <section className="grid gap-5 xl:grid-cols-[1.4fr_1fr]">

                {/* Clinical Chart */}

                <article className="rounded-2xl border border-border/60 bg-surface p-6 shadow-sm">

                    <h2 className="flex items-center gap-3 text-xl font-bold">

                        <ShieldCheck className="text-brand-teal" />

                        Conclusão das fichas clínicas

                    </h2>

                    <div className="mt-8 flex flex-col items-center gap-8 sm:flex-row">

                        {/* Donut Chart */}

                        <div
                            role="img"
                            aria-label={`${Math.round(completedPercentage)}% das fichas concluídas`}
                            className="flex h-48 w-48 shrink-0 items-center justify-center rounded-full"
                            style={{
                                background: chartBackground
                            }}
                        >

                            <div className="flex h-36 w-36 flex-col items-center justify-center rounded-full bg-surface">

                                <span className="text-4xl font-extrabold">
                                    {Math.round(completedPercentage)}%
                                </span>

                                <span className="text-sm text-muted">
                                    Concluídas
                                </span>

                            </div>

                        </div>

                        {/* Chart Legend */}

                        <div className="w-full flex-1 divide-y divide-border">

                            {clinicalSummary.map(item => (

                                <div
                                    key={item.label}
                                    className="flex items-start gap-3 py-3"
                                >

                                    <span className={`mt-1 h-4 w-4 shrink-0 rounded ${item.color}`} />

                                    <div>

                                        <p className="text-sm font-semibold">
                                            {item.label}
                                        </p>

                                        <p className="text-xs text-muted">
                                            {item.value} colaboradores ({Math.round(item.percentage)}%)
                                        </p>

                                    </div>

                                </div>

                            ))}

                        </div>

                    </div>

                </article>

                {/* Invitations Overview */}

                <article className="rounded-2xl border border-border/60 bg-surface p-6 shadow-sm">

                    <h2 className="flex items-center gap-3 text-xl font-bold">

                        <Mail className="text-brand-teal" />

                        Convites empresariais

                    </h2>

                    <p className="mt-2 text-sm text-muted">
                        Acompanhe os convites da sua empresa.
                    </p>

                    <div className="mt-6 divide-y divide-border">

                        {[
                            ['Pendentes', pendingInvitations],
                            ['Aceitos', acceptedInvitations],
                            ['Expirados', expiredInvitations]
                        ].map(([label, value]) => (

                            <div
                                key={label}
                                className="flex items-center justify-between py-3"
                            >

                                <span className="text-sm text-muted">
                                    {label}
                                </span>

                                <span className="text-lg font-bold">
                                    {value}
                                </span>

                            </div>

                        ))}

                    </div>

                    <Button
                        to="/admin/invitations"
                        variant="secondary"
                        className="mt-5 w-full text-sm"
                    >

                        Gerenciar convites

                        <ArrowRight size={16} />

                    </Button>

                </article>

            </section>

            {/* Recent Employees */}

            <section className="rounded-2xl border border-border/60 bg-surface p-6 shadow-sm">

                <div className="flex flex-wrap items-center justify-between gap-4">

                    <div>

                        <h2 className="flex items-center gap-3 text-xl font-bold">

                            <Users className="text-brand-teal" />

                            Colaboradores recentes

                        </h2>

                        <p className="mt-2 text-sm text-muted">
                            Colaboradores ativos com os vínculos mais recentes.
                        </p>

                    </div>

                    <Button
                        to="/admin/invitations"
                        className="text-sm"
                    >

                        <Plus size={18} />

                        Convidar colaborador

                    </Button>

                </div>

                {recentEmployees.length === 0 ? (

                    <div className="py-12 text-center">

                        <Users
                            size={40}
                            className="mx-auto text-brand-teal"
                        />

                        <p className="mt-4 font-semibold">
                            Nenhum colaborador ativo
                        </p>

                        <p className="mt-2 text-sm text-muted">
                            Envie um convite para começar a cadastrar sua equipe.
                        </p>

                    </div>

                ) : (

                    <div className="mt-6 overflow-x-auto">

                        <table className="w-full min-w-[560px] text-left text-sm">

                            <thead className="bg-background">

                                <tr>

                                    <th className="rounded-l-lg px-4 py-3">
                                        Colaborador
                                    </th>

                                    <th className="px-4 py-3">
                                        Cargo
                                    </th>

                                    <th className="rounded-r-lg px-4 py-3">
                                        Ficha clínica
                                    </th>

                                </tr>

                            </thead>

                            <tbody className="divide-y divide-border">

                                {recentEmployees.map(employee => (

                                    <tr key={employee.membership_id}>

                                        <td className="px-4 py-4">

                                            <p className="font-semibold">
                                                {employee.user.nome} {employee.user.sobrenome}
                                            </p>

                                            <p className="text-xs text-muted">
                                                {employee.user.email}
                                            </p>

                                        </td>

                                        <td className="px-4 py-4">
                                            {employee.cargo || 'Não informado'}
                                        </td>

                                        <td className="px-4 py-4">

                                            <ClinicalStatusBadge
                                                status={employee.clinical_status}
                                            />

                                        </td>

                                    </tr>

                                ))}

                            </tbody>

                        </table>

                    </div>

                )}

                <Button
                    to="/admin/employees"
                    variant="secondary"
                    className="mt-6 text-sm"
                >

                    Ver todos os colaboradores

                    <ArrowRight size={16} />

                </Button>

            </section>

        </div>
    );
}

// =====================================================================================
// Export

export default AdminDashboardPage;