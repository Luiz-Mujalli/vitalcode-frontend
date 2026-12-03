// =====================================================================================
// Imports

import { NavLink } from 'react-router-dom';

import {
    LayoutDashboard,
    HeartPulse,
    QrCode,
    Mail,
    ArrowLeftRight,
    LogOut,
    X
} from 'lucide-react';

import useAuth from '../../hooks/useAuth';

import logo from '../../assets/images/logo-nome-navbar.webp';

// =====================================================================================
// Navigation Items

const navigationItems = [
    {
        label: 'Visão geral',
        to: '/employee/dashboard',
        icon: LayoutDashboard,
        available: true
    },
    {
        label: 'Ficha clínica',
        to: '/employee/clinical-profile',
        icon: HeartPulse,
        available: false
    },
    {
        label: 'Minhas credenciais',
        to: '/employee/credentials',
        icon: QrCode,
        available: false
    }
];

// =====================================================================================
// Main Component

function EmployeeSidebar({ isOpen, onClose }) {

    // Authentication Context

    const {
        activeMembership,
        memberships,
        logout
    } = useAuth();

    // =================================================================================
    // Component Content

    return (

        <>

            {/* Mobile Overlay */}

            {isOpen && (

                <button
                    type="button"
                    aria-label="Fechar menu"
                    onClick={onClose}
                    className="fixed inset-0 z-40 bg-black/40 lg:hidden"
                />

            )}

            {/* Sidebar */}

            <aside
                className={`
                    fixed inset-y-0 left-0 z-50
                    flex w-64 flex-col overflow-hidden
                    bg-brand-navy text-white
                    transition-transform duration-300
                    lg:translate-x-0
                    ${isOpen
                        ? 'translate-x-0'
                        : '-translate-x-full'
                    }
                `}
            >

                {/* Decorative Background */}

                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{
                        backgroundImage:
                            'radial-gradient(ellipse at bottom left, #00BDA066, transparent 55%)'
                    }}
                />

                {/* Decorative Lines */}

                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-12 -left-36 h-96 w-96 rounded-full border-[24px] border-brand-teal/10"
                />

                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-24 -left-44 h-[440px] w-[440px] rounded-full border-[24px] border-brand-teal/10"
                />

                {/* Logo */}

                <div className="relative flex shrink-0 items-center justify-center px-6 py-8">

                    <img
                        src={logo}
                        alt="VitalCode"
                        className="h-32 w-auto object-contain"
                    />

                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Fechar menu"
                        className="absolute right-3 top-3 lg:hidden"
                    >

                        <X size={22} />

                    </button>

                </div>

                {/* Company Information */}

                <div className="relative mx-5 mb-6 shrink-0 border-b border-white/15 pb-5">

                    <p className="text-xs uppercase tracking-widest text-white/50">

                        Empresa selecionada

                    </p>

                    <p className="mt-2 wrap-break-word text-sm font-semibold">

                        {activeMembership.company_name}

                    </p>

                </div>

                {/* Navigation */}

                <nav className="relative min-h-0 flex-1 space-y-2 overflow-y-auto px-4">

                    {navigationItems.map(item => {

                        const Icon = item.icon;

                        // Unavailable Features

                        if (!item.available) {

                            return (

                                <div
                                    key={item.to}
                                    aria-disabled="true"
                                    className="flex cursor-not-allowed items-center gap-4 rounded-xl border-l-4 border-transparent px-4 py-3.5 text-sm text-white/40"
                                >

                                    <Icon
                                        size={22}
                                        className="shrink-0"
                                    />

                                    <div>

                                        <p>{item.label}</p>

                                        <p className="mt-1 text-[10px]">

                                            Em breve

                                        </p>

                                    </div>

                                </div>

                            );

                        }

                        // Available Features

                        return (

                            <NavLink
                                key={item.to}
                                to={item.to}
                                onClick={onClose}
                                className={({ isActive }) => `
                                    flex items-center gap-4
                                    rounded-xl border-l-4
                                    px-4 py-3.5 text-sm font-medium
                                    transition-colors
                                    ${isActive
                                        ? 'border-brand-accent bg-brand-teal/20'
                                        : 'border-transparent hover:bg-white/10'
                                    }
                                `}
                            >

                                <Icon size={22} />

                                {item.label}

                            </NavLink>

                        );

                    })}

                    {/* Personal Account Navigation */}

                    <div className="mt-5 border-t border-white/15 pt-5">

                        <p className="mb-3 px-4 text-xs uppercase tracking-widest text-white/50">

                            Minha conta

                        </p>

                        <NavLink
                            to="/my-invitations"
                            onClick={onClose}
                            className="flex items-center gap-4 rounded-xl border-l-4 border-transparent px-4 py-3.5 text-sm font-medium transition-colors hover:bg-white/10"
                        >

                            <Mail size={22} />

                            Meus convites

                        </NavLink>

                    </div>

                </nav>

                {/* Bottom Actions */}

                <div className="relative shrink-0 space-y-2 p-4">

                    {memberships.length > 1 && (

                        <NavLink
                            to="/select-company"
                            onClick={onClose}
                            className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm hover:bg-white/10"
                        >

                            <ArrowLeftRight size={20} />

                            Trocar empresa

                        </NavLink>

                    )}

                    <button
                        type="button"
                        onClick={logout}
                        className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm hover:bg-white/10"
                    >

                        <LogOut size={20} />

                        Sair da plataforma

                    </button>

                </div>

            </aside>

        </>

    );

}

// =====================================================================================
// Export

export default EmployeeSidebar;