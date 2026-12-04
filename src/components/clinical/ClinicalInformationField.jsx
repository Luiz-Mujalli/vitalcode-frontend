// =====================================================================================
// Imports

import { useId, useState } from 'react';

import {
    Check,
    X,
    CircleHelp
} from 'lucide-react';

// =====================================================================================
// Resolve Initial Answer

function resolveAnswer(value, negativeValue, unknownValue) {

    if (!value) {
        return '';
    }

    if (value === negativeValue) {
        return 'no';
    }

    if (value === unknownValue) {
        return 'unknown';
    }

    return 'yes';

}

// =====================================================================================
// Answer Options

const answerOptions = [
    {
        value: 'yes',
        label: 'Sim',
        icon: Check
    },
    {
        value: 'no',
        label: 'Não',
        icon: X
    },
    {
        value: 'unknown',
        label: 'Não sei',
        icon: CircleHelp
    }
];

// =====================================================================================
// Main Component

function ClinicalInformationField({
    question,
    descriptionLabel,
    placeholder,
    negativeValue,
    value = '',
    onChange,
    error,
    disabled = false
}) {

    // Field Identification

    const fieldId = useId();

    const errorId = `${fieldId}-error`;

    const unknownValue = 'Não sei informar';

    // State

    const [answer, setAnswer] = useState(() =>
        resolveAnswer(
            value,
            negativeValue,
            unknownValue
        )
    );

    // =================================================================================
    // Answer Selection

    function handleAnswerChange(selectedAnswer) {

        setAnswer(selectedAnswer);

        if (selectedAnswer === 'no') {

            onChange(negativeValue);

            return;

        }

        if (selectedAnswer === 'unknown') {

            onChange(unknownValue);

            return;

        }

        if (selectedAnswer === 'yes' && answer !== 'yes') {

            onChange('');

        }

    }

    // =================================================================================
    // Component Content

    return (

        <fieldset disabled={disabled}>

            <legend className="mb-4 text-sm font-semibold text-brand-navy">

                {question}

            </legend>

            {/* Answer Options */}

            <div className="grid grid-cols-3 gap-2 sm:gap-3">

                {answerOptions.map(option => {

                    const Icon = option.icon;

                    const isSelected = answer === option.value;

                    return (

                        <label
                            key={option.value}
                            className={`
                                flex cursor-pointer items-center
                                justify-center gap-2 rounded-xl
                                border px-2 py-3 text-sm font-semibold
                                transition-colors
                                focus-within:ring-2
                                focus-within:ring-brand-teal/30
                                ${isSelected
                                    ? 'border-brand-teal bg-brand-teal/10 text-brand-navy'
                                    : 'border-border bg-surface text-muted hover:border-brand-teal'
                                }
                            `}
                        >

                            <input
                                type="radio"
                                name={fieldId}
                                value={option.value}
                                checked={isSelected}
                                onChange={() =>
                                    handleAnswerChange(option.value)
                                }
                                className="sr-only"
                            />

                            <Icon
                                size={18}
                                aria-hidden="true"
                                className="hidden shrink-0 sm:block"
                            />

                            {option.label}

                        </label>

                    );

                })}

            </div>

            {/* Clinical Description */}

            {answer === 'yes' && (

                <div className="mt-5">

                    <label
                        htmlFor={fieldId}
                        className="mb-2 block text-sm font-semibold text-brand-navy"
                    >

                        {descriptionLabel}

                    </label>

                    <textarea
                        id={fieldId}
                        value={value ?? ''}
                        onChange={event =>
                            onChange(event.target.value)
                        }
                        placeholder={placeholder}
                        maxLength={5000}
                        rows={4}
                        aria-invalid={Boolean(error)}
                        aria-describedby={
                            error ? errorId : undefined
                        }
                        className={`
                            w-full resize-y rounded-lg border
                            bg-surface px-4 py-3 text-sm
                            text-brand-navy outline-none
                            transition-colors
                            placeholder:text-muted/70
                            focus:ring-2
                            ${error
                                ? 'border-danger focus:ring-danger/20'
                                : 'border-border focus:border-brand-teal focus:ring-brand-teal/20'
                            }
                        `}
                    />

                    <p className="mt-1 text-right text-xs text-muted">

                        {(value ?? '').length}/5000

                    </p>

                </div>

            )}

            {/* Validation Error */}

            {error && (

                <p
                    id={errorId}
                    className="mt-2 text-sm text-danger"
                >

                    {error}

                </p>

            )}

        </fieldset>

    );

}

// =====================================================================================
// Export

export default ClinicalInformationField;