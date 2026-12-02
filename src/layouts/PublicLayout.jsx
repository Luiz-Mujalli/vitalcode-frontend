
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

            element?.scrollIntoView({
                behavior: 'smooth'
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
                        ? 'relative z-50 bg-transparent'
                        : 'sticky top-0 z-50 border-b border-border bg-surface/95 backdrop-blur'
                }
            >

                <div className="mx-auto flex h-28 max-w-[1440px] items-center justify-between gap-4 px-6 lg:h-36 lg:px-12">

                    {/* Navbar Logo */}

                    <Link
                        to="/"
                        className="shrink-0"
                    >
                        <img
                            src={logoNavbar}
                            alt="VitalCode"
                            className="h-20 w-auto object-contain lg:h-40"
                        />
                    </Link>

                    {/* Navigation */}

                    <nav
                        aria-label="Navegação principal"
                        className="hidden items-center gap-7 lg:flex"
                    >
                        {navigation.map((item) => (
                            <Link
                                key={item.to}
                                to={item.to}
                                className="text-sm font-semibold uppercase text-muted transition-colors hover:text-brand-teal"
                            >
                                {item.label}
                            </Link>
                        ))}
                    </nav>

                    {/* Platform Access */}

                    <Button
                        to="/login"
                        className="text-xs uppercase sm:text-sm"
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
