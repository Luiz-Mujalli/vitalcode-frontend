// =====================================================================================
// Imports

import {
    Navigate,
    Outlet
} from 'react-router-dom';

import { LoaderCircle } from 'lucide-react';

import useAuth from '../hooks/useAuth';

import Button from '../components/ui/Button';

import getAuthenticatedRoute from '../utils/getAuthenticatedRoute';

// =====================================================================================
// Main Component

function ProtectedRoute({
    allowedRoles = [],
    requiresMembership = allowedRoles.length > 0
}) {

    // Authentication

    const {
        isAuthenticated,
        isLoading,
        memberships,
        activeMembership,
        sessionError,
        logout
    } = useAuth();

    // =================================================================================
    // Loading State

    if (isLoading) {
        return (
            <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-background">

                <LoaderCircle
                    size={36}
                    className="animate-spin text-brand-teal"
                />

                <p className="text-sm text-muted">
                    Verificando sua sessão...
                </p>

            </div>
        );
    }

    // =================================================================================
    // Session Error

    if (sessionError) {
        return (
            <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-background px-6 text-center">

                <h1 className="text-2xl font-bold">
                    Não foi possível verificar sua sessão
                </h1>

                <p className="text-muted">
                    Verifique sua conexão e tente novamente.
                </p>

                <Button onClick={() => window.location.reload()}>
                    Tentar novamente
                </Button>

                <Button
                    variant="secondary"
                    onClick={logout}
                >
                    Voltar ao login
                </Button>

            </div>
        );
    }

    // =================================================================================
    // Authentication Validation

    if (!isAuthenticated) {
        return (
            <Navigate
                to="/login"
                replace
            />
        );
    }

    // =================================================================================
    // Membership Validation

    if (requiresMembership && !activeMembership) {
        return (
            <Navigate
                to={
                    memberships.length === 0
                        ? '/no-membership'
                        : '/select-company'
                }
                replace
            />
        );
    }

    // =================================================================================
    // Authorization Validation

    const hasPermission =
        allowedRoles.length === 0 ||
        allowedRoles.includes(activeMembership?.role);

    if (!hasPermission) {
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
    // Protected Content

    return <Outlet />;
}

// =====================================================================================
// Export

export default ProtectedRoute;