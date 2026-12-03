// =====================================================================================
// Imports

import { Navigate } from 'react-router-dom';

import {
    Building2,
    RefreshCw,
    LogOut,
    Mail
} from 'lucide-react';

import { useState } from 'react';

import { toast } from 'sonner';

import Logo from '../../components/common/Logo';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';

import useAuth from '../../hooks/useAuth';

import getAuthenticatedRoute from '../../utils/getAuthenticatedRoute';

// =====================================================================================
// Main Component

function NoMembershipPage() {

    // Authentication Context

    const {
        user,
        memberships,
        activeMembership,
        refreshSession,
        logout
    } = useAuth();

    // States

    const [isRefreshing, setIsRefreshing] = useState(false);

    // =================================================================================
    // Refresh Memberships

    async function handleRefresh() {

        setIsRefreshing(true);

        try {

            const data = await refreshSession();

            if (data && data.memberships.length === 0) {

                toast.info(
                    'Nenhum vínculo empresarial ativo encontrado.'
                );
            }

        } catch {

            toast.error(
                'Não foi possível atualizar seus vínculos.'
            );

        } finally {

            setIsRefreshing(false);
        }
    }

    // =================================================================================
    // Membership Validation

    if (memberships.length > 0) {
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
        <main className="flex min-h-screen items-center justify-center bg-background px-6 py-12">

            <Card className="w-full max-w-lg text-center shadow-xl">

                {/* Logo */}

                <div className="mb-8 flex justify-center">

                    <Logo size="w-36" />

                </div>

                {/* Status Icon */}

                <div className="mx-auto mb-6 flex size-16 items-center justify-center rounded-2xl bg-brand-teal/10 text-brand-teal">

                    <Building2 size={32} />

                </div>

                {/* Page Header */}

                <h1 className="text-2xl font-extrabold sm:text-3xl">
                    Olá, {user.nome}!
                </h1>

                <h2 className="mt-4 font-semibold text-brand-navy">
                    Nenhum vínculo empresarial ativo
                </h2>

                <p className="mt-3 text-sm leading-relaxed text-muted">

                    Sua conta está cadastrada na VitalCode,
                    mas ainda não possui um vínculo empresarial ativo.
                    Consulte seus convites recebidos ou entre em contato
                    com o administrador da sua empresa para verificar
                    seu acesso.

                </p>

                {/* Actions */}

                <div className="mt-8 flex flex-col gap-3">

                    <Button
                        to="/my-invitations"
                        className="w-full"
                        disabled={isRefreshing}
                    >

                        <Mail size={18} />

                        Consultar meus convites

                    </Button>

                    <Button
                        variant="secondary"
                        onClick={handleRefresh}
                        isLoading={isRefreshing}
                        className="w-full"
                    >

                        <RefreshCw size={18} />

                        Atualizar vínculos

                    </Button>

                    <Button
                        variant="secondary"
                        onClick={logout}
                        disabled={isRefreshing}
                        className="w-full"
                    >

                        <LogOut size={18} />

                        Sair da plataforma

                    </Button>

                </div>

            </Card>

        </main>
    );
}

// =====================================================================================
// Export

export default NoMembershipPage;