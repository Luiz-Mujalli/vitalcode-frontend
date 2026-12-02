// =====================================================================================
// Main Component

function Card({
    children,
    className = '',
    ...props
}) {
    return (
        <div
            {...props}
            className={`
                rounded-2xl
                border border-border
                bg-surface
                p-6 shadow-sm
                ${className}
            `}
        >
            {children}
        </div>
    );
}

// =====================================================================================
// Export

export default Card;