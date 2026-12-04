// =====================================================================================
// Imports

import Card from '../ui/Card';

// =====================================================================================
// Main Component

function ClinicalFormSection({
    title,
    description,
    icon: Icon,
    children
}) {

    return (

        <Card className="rounded-2xl! shadow-sm">

            {/* Section Header */}

            <div className="mb-6 flex items-start gap-4">

                {Icon && (

                    <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-brand-teal/10 text-brand-teal">

                        <Icon size={25} />

                    </div>

                )}

                <div>

                    <h2 className="text-lg font-bold text-brand-navy">

                        {title}

                    </h2>

                    {description && (

                        <p className="mt-1 text-sm leading-relaxed text-muted">

                            {description}

                        </p>

                    )}

                </div>

            </div>

            {/* Section Content */}

            <div>

                {children}

            </div>

        </Card>

    );

}

// =====================================================================================
// Export

export default ClinicalFormSection;