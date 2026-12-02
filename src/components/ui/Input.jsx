// =====================================================================================
// Imports

import { useId } from 'react';

// =====================================================================================
// Main Component

function Input({
    label,
    error,
    icon: Icon,
    rightElement,
    id,
    className = '',
    ...props
}) {
    const generatedId = useId();
    const inputId = id ?? generatedId;
    const errorId = `${inputId}-error`;

    return (
        <div className="flex w-full flex-col gap-2">

            {label && (
                <label
                    htmlFor={inputId}
                    className="text-sm font-semibold text-brand-navy"
                >
                    {label}

                    {props.required && (
                        <span className="ml-1 text-danger">*</span>
                    )}
                </label>
            )}

            <div className="relative">

                {Icon && (
                    <Icon
                        size={20}
                        aria-hidden="true"
                        className="
                            pointer-events-none absolute
                            left-3 top-1/2 -translate-y-1/2
                            text-muted
                        "
                    />
                )}

                <input
                    {...props}
                    id={inputId}
                    aria-invalid={Boolean(error)}
                    aria-describedby={
                        error
                            ? errorId
                            : props['aria-describedby']
                    }
                    className={`
                        w-full rounded-lg border
                        bg-surface px-4 py-3
                        text-sm text-brand-navy
                        outline-none transition-colors
                        placeholder:text-muted/70
                        focus:ring-2
                        disabled:bg-background
                        disabled:opacity-60
                        ${Icon ? 'pl-11' : ''}
                        ${rightElement ? 'pr-12' : ''}
                        ${error
                            ? 'border-danger focus:ring-danger/20'
                            : 'border-border focus:border-brand-teal focus:ring-brand-teal/20'
                        }
                        ${className}
                    `}
                />

                {rightElement && (
                    <div className="absolute right-3 top-1/2 flex -translate-y-1/2 items-center">
                        {rightElement}
                    </div>
                )}

            </div>

            {error && (
                <span
                    id={errorId}
                    className="text-sm text-danger"
                >
                    {error}
                </span>
            )}

        </div>
    );
}

// =====================================================================================
// Export

export default Input;