// =====================================================================================
// Imports

import { Link } from 'react-router-dom';

// =====================================================================================
// Button Variants

const variants = {
    primary: 'bg-button-gradient text-white hover:opacity-90',

    secondary: 'border border-brand-navy text-brand-navy hover:bg-brand-navy/5',

    danger: 'bg-danger text-white hover:opacity-90'
};

// =====================================================================================
// Main Component

function Button({
    children,
    variant = 'primary',
    type = 'button',
    disabled = false,
    isLoading = false,
    className = '',
    to,
    ...props
}) {
    const isDisabled = disabled || isLoading;

    const buttonClasses = `
        inline-flex items-center justify-center gap-2
        rounded-lg px-6 py-3
        font-semibold transition-all duration-200 motion-reduce:transition-none
        motion-safe:enabled:active:scale-[0.98]
        focus-visible:outline-2
        focus-visible:outline-offset-2
        focus-visible:outline-brand-teal
        disabled:cursor-not-allowed
        disabled:opacity-50
        ${variants[variant] ?? variants.primary}
        ${className}
    `;

    const content = isLoading ? 'Carregando...' : children;

    // Navigation Link

    if (to !== undefined) {
        if (isDisabled) {
            return (
                <span
                    role="link"
                    aria-disabled="true"
                    aria-busy={isLoading}
                    className={`${buttonClasses} cursor-not-allowed opacity-50`}
                >
                    {content}
                </span>
            );
        }

        return (
            <Link
                {...props}
                to={to}
                className={`${buttonClasses} motion-safe:active:scale-[0.98]`}
            >
                {content}
            </Link>
        );
    }

    // Standard Button

    return (
        <button
            {...props}
            type={type}
            disabled={isDisabled}
            aria-busy={isLoading}
            className={buttonClasses}
        >
            {content}
        </button>
    );
}

// =====================================================================================
// Export

export default Button;