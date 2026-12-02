// =====================================================================================
// Imports

import { ShieldAlert } from 'lucide-react';

import useAuth from '../../hooks/useAuth';

import Button from '../../components/ui/Button';

// =====================================================================================
// Main Component

function AccessDeniedPage() {

    const { logout } = useAuth();

    return (
        <main className="flex min-h-screen flex-col items-center justify-center bg-background px-6 text-center">

            <ShieldAlert
                size={56}
                className="mb-6 text-brand-teal"
            />

            <h1 className="text-3xl font-extrabold">
                Acesso não permitido
            </h1>

            <p className="mt-4 max-w-md text-muted">
                Sua conta não possui as permissões necessárias
                para acessar esta área da plataforma.
            </p>

            <Button
                onClick={logout}
                className="mt-8"
            >
                Sair da plataforma
            </Button>

        </main>
    );
}

// =====================================================================================
// Export

export default AccessDeniedPage;