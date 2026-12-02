// =====================================================================================
// Imports

import {
    Check,
    Clock,
    AlertTriangle
} from 'lucide-react';

// =====================================================================================
// Status Configuration

const statuses = {

    completed: {
        label: 'Concluída',
        icon: Check,
        className: 'bg-emerald-100 text-emerald-700'
    },

    in_progress: {
        label: 'Em andamento',
        icon: Clock,
        className: 'bg-blue-100 text-blue-700'
    },

    pending: {
        label: 'Pendente',
        icon: AlertTriangle,
        className: 'bg-red-100 text-red-700'
    }

};

// =====================================================================================
// Main Component

function ClinicalStatusBadge({ status }) {

    const config = statuses[status];

    if (!config) {

        return (
            <span className="text-xs text-muted">
                Não se aplica
            </span>
        );
    }

    const Icon = config.icon;

    return (

        <span
            className={`
                inline-flex items-center gap-1.5
                whitespace-nowrap rounded-full
                px-3 py-1.5 text-xs font-medium
                ${config.className}
            `}
        >

            <Icon size={14} />

            {config.label}

        </span>
    );
}

// =====================================================================================
// Export

export default ClinicalStatusBadge;