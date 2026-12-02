// =====================================================================================
// Color Variants

const colors = {
    teal: 'bg-brand-teal/10 text-brand-teal',
    blue: 'bg-blue-100 text-blue-600',
    red: 'bg-red-100 text-danger'
};

// =====================================================================================
// Main Component

function DashboardStatCard({
    title,
    value,
    description,
    icon: Icon,
    color = 'teal'
}) {

    return (

        <article className="flex items-start gap-4 rounded-2xl border border-border/60 bg-surface p-5 shadow-sm">

            <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${colors[color]}`}>

                <Icon size={26} />

            </div>

            <div className="min-w-0">

                <p className="text-sm font-medium">
                    {title}
                </p>

                <p className="mt-1 text-3xl font-extrabold">
                    {value}
                </p>

                <p className="mt-1 text-xs text-muted">
                    {description}
                </p>

            </div>

        </article>
    );
}

// =====================================================================================
// Export

export default DashboardStatCard;