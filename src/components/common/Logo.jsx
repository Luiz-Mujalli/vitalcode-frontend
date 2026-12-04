// =====================================================================================
// Imports

import { Link } from 'react-router-dom';

import logo from '../../assets/images/logo-nome-navbar.webp';

// =====================================================================================
// Main Component

function Logo({
    size = 'w-40',
    className = '',
    onClick
}) {

    return (

        <Link
            to="/"
            onClick={onClick}
            aria-label="VitalCode - Página inicial"
            className="
                inline-flex shrink-0 rounded-lg
                focus-visible:outline-2
                focus-visible:outline-offset-4
                focus-visible:outline-brand-teal
            "
        >

            <img
                src={logo}
                alt="VitalCode"
                className={`
                    h-auto object-contain
                    ${size}
                    ${className}
                `}
            />

        </Link>

    );

}

// =====================================================================================
// Export

export default Logo;