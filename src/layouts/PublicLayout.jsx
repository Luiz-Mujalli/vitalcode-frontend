// =====================================================================================
// Imports

import { useEffect } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';

import Button from '../components/ui/Button';

import logoNavbar from '../assets/images/logo-nome-navbar.webp';

// =====================================================================================
// Navigation Data

const navigation = [
    { label: 'Solução', to: '/#solucao' },
    { label: 'Como funciona', to: '/#como-funciona' },
    { label: 'Vantagens', to: '/#vantagens' },
    { label: 'Para empresas', to: '/#para-empresas' }
];

// =====================================================================================
// Main Component

function PublicLayout() {
    const { pathname, hash } = useLocation();
    const isHomePage = pathname === '/';

    // Scroll Management

    useEffect(() => {
        if (hash) {
            const element = document.getElementById(
                hash.slice(1)
            );

            const prefersReducedMotion = window.matchMedia(
                '(prefers-reduced-motion: reduce)'
            ).matches;

            element?.scrollIntoView({
                behavior: prefersReducedMotion
                    ? 'instant'
                    : 'smooth'
            });
        } else {
            window.scrollTo(0, 0);
        }
    }, [pathname, hash]);

    return (
        <div className="flex min-h-screen flex-col">

            {/* Header */}

            <header
                className={
                    isHomePage
                        ? 'relative z-50 bg-transparent vc-fade-down'
                        : 'sticky top-0 z-50 border-b border-border bg-surface/95 backdrop-blur'
                }
            >

                <div className="
                    mx-auto flex h-24 max-w-[1440px]
                    items-center justify-between
                    gap-2 px-4
                    sm:h-28 sm:gap-4 sm:px-6
                    lg:h-32 lg:px-12
                ">

                    {/* Navbar Logo */}

                    <Link
                        to="/"
                        aria-label="VitalCode - Página inicial"
                        className="
                            shrink-0 rounded-lg
                            focus-visible:outline-2
                            focus-visible:outline-brand-teal
                        "
                    >
                        <img
                            src={logoNavbar}
                            alt="VitalCode"
                            className="
                                h-20 w-auto object-contain
                                sm:h-24 lg:h-32
                            "
                        />
                    </Link>

                    {/* Navigation */}

                    <nav
                        aria-label="Navegação principal"
                        className="
                            hidden items-center
                            gap-5 lg:flex xl:gap-7
                        "
                    >
                        {navigation.map((item) => (
                            <Link
                                key={item.to}
                                to={item.to}
                                className="
                                    whitespace-nowrap
                                    text-sm font-semibold
                                    uppercase text-muted
                                    transition-colors duration-200
                                    hover:text-brand-teal
                                "
                            >
                                {item.label}
                            </Link>
                        ))}
                    </nav>

                    {/* Platform Access */}

                    <Button
                        to="/login"
                        className="
                            shrink-0 whitespace-nowrap
                            text-center uppercase
                            px-3! py-2.5!
                            text-[10px]
                            min-[352px]:px-4!
                            min-[352px]:text-xs
                            sm:px-6! sm:py-3!
                            sm:text-sm
                        "
                    >
                        Acessar plataforma
                    </Button>

                </div>

            </header>

            {/* Main Content */}

            <main className="flex-1">
                <Outlet />
            </main>

        </div>
    );
}

// =====================================================================================
// Export

export default PublicLayout;
