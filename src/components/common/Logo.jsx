// =====================================================================================
// Imports

import logo from '../../assets/images/logo-nome-navbar.webp';

// =====================================================================================
// Main Component

function Logo({
    size = 'w-40',
    className = ''
}) {
    return (
        <img
            src={logo}
            alt="VitalCode"
            className={`
                h-auto object-contain
                ${size}
                ${className}
            `}
        />
    );
}

// =====================================================================================
// Export

export default Logo;