// =====================================================================================
// Imports

import useAuth from '../../hooks/useAuth';

import Button from '../../components/ui/Button';

// =====================================================================================
// Main Component

function EmployeeDashboardPage() {

    // Authentication Context

    const {
        user,
        memberships,
        activeMembership,
        logout
    } = useAuth();

    return (

        <main className="mx-auto max-w-7xl px-6 py-16">

            <h1 className="text-3xl font-extrabold">
                Painel do colaborador
            </h1>

            <p className="mt-4 text-muted">
                Bem-vindo, {user.nome} {user.sobrenome}.
            </p>

            <div className="mt-6 space-y-2">

                <p>
                    Empresa: {activeMembership.company_name}
                </p>

                <p>
                    Vínculo: {activeMembership.id}
                </p>

                <p>
                    Perfil: Colaborador
                </p>

            </div>

            {/* Navigation Actions */}

            <div className="mt-8 flex flex-wrap gap-4">

                {memberships.length > 1 && (

                    <Button
                        to="/select-company"
                        variant="secondary"
                    >
                        Trocar empresa
                    </Button>

                )}

                <Button onClick={logout}>
                    Sair da plataforma
                </Button>

            </div>

        </main>
    );
}

// =====================================================================================
// Export

export default EmployeeDashboardPage;