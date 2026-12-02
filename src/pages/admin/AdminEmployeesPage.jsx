// =====================================================================================
// Imports

import { useEffect, useState } from 'react';

import {
    Users,
    Search,
    Plus,
    LoaderCircle
} from 'lucide-react';

import useAuth from '../../hooks/useAuth';

import employeesService from '../../services/employees/employeesService';

import Button from '../../components/ui/Button';
import ClinicalStatusBadge from '../../components/admin/ClinicalStatusBadge';

// =====================================================================================
// Main Component

function AdminEmployeesPage() {

    const { activeMembership } = useAuth();

    const companyId = activeMembership.company_id;

    // States

    const [employees, setEmployees] = useState([]);
    const [search, setSearch] = useState('');
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);
    const [actionError, setActionError] = useState(null);
    const [deactivatingId, setDeactivatingId] = useState(null);
    const [reloadKey, setReloadKey] = useState(0);

    // =================================================================================
    // Load Employees

    useEffect(() => {

        const controller = new AbortController();


        const timeout = setTimeout(async () => {

            setIsLoading(true);
            setError(null);

            try {

                const data = await employeesService.list(
                    companyId,
                    search.trim(),
                    controller.signal
                );

                if (controller.signal.aborted) return;

                setEmployees(
                    data.filter(employee => employee.role === 'employee')
                );

            } catch {

                if (controller.signal.aborted) return;

                setError('Não foi possível consultar os colaboradores.');

            } finally {

                if (!controller.signal.aborted) {
                    setIsLoading(false);
                }

            }

        }, 300);

        return () => {

            clearTimeout(timeout);
            controller.abort();

        };

    }, [companyId, search, reloadKey]);

    // =================================================================================
    // Deactivate Employee

    async function handleDeactivate(employee) {

        if (deactivatingId !== null) return;

        const confirmed = window.confirm(
            `Deseja realmente desativar o vínculo de ${employee.user.nome} com esta empresa?`
        );

        if (!confirmed) return;

        setDeactivatingId(employee.user.id);
        setActionError(null);

        try {

            await employeesService.deactivate(
                companyId,
                employee.user.id
            );

            setReloadKey(value => value + 1);

        } catch (error) {

            setActionError(
                error.response?.data?.error ||
                'Não foi possível desativar o colaborador.'
            );

        } finally {

            setDeactivatingId(null);

        }
    }

    // =================================================================================
    // Page Content

    return (

        <div className="space-y-6">

            {/* Page Header */}

            <div className="flex flex-wrap items-center justify-between gap-4">

                <div>

                    <h1 className="text-3xl font-extrabold">
                        Colaboradores
                    </h1>

                    <p className="mt-2 text-muted">
                        Gerencie os colaboradores da sua empresa.
                    </p>

                </div>

                <Button to="/admin/invitations">

                    <Plus size={18} />

                    Convidar colaborador

                </Button>

            </div>

            {/* Employees Card */}

            <section className="rounded-2xl border border-border bg-surface p-6 shadow-sm">

                {/* Search */}

                <div className="relative max-w-md">

                    <Search
                        size={19}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"
                    />

                    <input
                        type="search"
                        aria-label="Pesquisar colaboradores"
                        value={search}
                        maxLength={100}
                        onChange={event => setSearch(event.target.value)}
                        placeholder="Pesquisar por nome ou sobrenome..."
                        className="w-full rounded-lg border border-border py-3 pl-10 pr-4 text-sm outline-none focus:border-brand-teal"
                    />

                </div>

                {/* Action Error */}

                {actionError && (

                    <p
                        role="alert"
                        className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-danger"
                    >
                        {actionError}
                    </p>

                )}

                {/* Loading State */}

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

                ) : employees.length === 0 ? (

                    <div className="py-12 text-center">

                        <Users
                            size={40}
                            className="mx-auto text-brand-teal"
                        />

                        <p className="mt-4 font-semibold">
                            Nenhum colaborador encontrado
                        </p>

                    </div>

                ) : (

                    <div className="mt-6 overflow-x-auto">

                        <table className="w-full min-w-[800px] text-left text-sm">

                            <thead className="bg-background">

                                <tr>

                                    <th className="px-4 py-3">
                                        Colaborador
                                    </th>

                                    <th className="px-4 py-3">
                                        Cargo
                                    </th>

                                    <th className="px-4 py-3">
                                        Vínculo
                                    </th>

                                    <th className="px-4 py-3">
                                        Ficha clínica
                                    </th>

                                    <th className="px-4 py-3">
                                        Ações
                                    </th>

                                </tr>

                            </thead>

                            <tbody className="divide-y divide-border">

                                {employees.map(employee => (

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

                                            <span className={`
                                                rounded-full px-3 py-1 text-xs font-medium
                                                ${employee.membership_status === 'active'
                                                    ? 'bg-emerald-100 text-emerald-700'
                                                    : 'bg-gray-100 text-gray-600'
                                                }
                                            `}>

                                                {employee.membership_status === 'active'
                                                    ? 'Ativo'
                                                    : 'Inativo'
                                                }

                                            </span>

                                        </td>

                                        <td className="px-4 py-4">

                                            <ClinicalStatusBadge
                                                status={employee.clinical_status}
                                            />

                                        </td>

                                        <td className="px-4 py-4">

                                            {employee.membership_status === 'active' && (

                                                <button
                                                    type="button"
                                                    disabled={deactivatingId !== null}
                                                    onClick={() => handleDeactivate(employee)}
                                                    className="text-xs font-semibold text-danger hover:underline disabled:opacity-50"
                                                >

                                                    {deactivatingId === employee.user.id
                                                        ? 'Desativando...'
                                                        : 'Desativar'
                                                    }

                                                </button>

                                            )}

                                        </td>

                                    </tr>

                                ))}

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

export default AdminEmployeesPage;