// =====================================================================================
// Imports

import { Menu } from 'lucide-react';

import useAuth from '../../hooks/useAuth';

// =====================================================================================
// Main Component

function AdminHeader({ onMenuClick }) {

    const { user } = useAuth();

    const initials = (
        `${user.nome?.[0] ?? ''}${user.sobrenome?.[0] ?? ''}`
    ).toUpperCase();

    return (

        <header className="flex items-center justify-between gap-4 border-b border-border bg-surface px-5 py-4 sm:px-8 vc-fade-in">

            {/* Mobile Menu */}

            <button
                type="button"
                onClick={onMenuClick}
                aria-label="Abrir menu"
                className="rounded-lg p-2 hover:bg-background lg:hidden"
            >
                <Menu size={24} />
            </button>

            {/* Platform Identification */}

            <p className="hidden text-sm font-medium text-muted lg:block">
                Painel administrativo
            </p>

            {/* User Information */}

            <div className="ml-auto flex items-center gap-3">

                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-teal/10 font-bold text-brand-navy">
                    {initials}
                </div>

                <div>

                    <p className="text-sm font-bold text-brand-navy">
                        {user.nome} {user.sobrenome}
                    </p>

                    <p className="text-xs text-muted">
                        Administrador
                    </p>

                </div>

            </div>

        </header>
    );
}

// =====================================================================================
// Export

export default AdminHeader;