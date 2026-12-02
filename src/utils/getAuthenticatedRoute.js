// =====================================================================================
// Main Function

function getAuthenticatedRoute(
    memberships = [],
    activeMembership = null
) {

    // No Memberships

    if (memberships.length === 0) {
        return '/no-membership';
    }

    // Membership Resolution

    const selectedMembership = activeMembership
        ?? (
            memberships.length === 1
                ? memberships[0]
                : null
        );

    // Company Selection

    if (!selectedMembership) {
        return '/select-company';
    }

    // Administrator Dashboard

    if (selectedMembership.role === 'admin') {
        return '/admin/dashboard';
    }

    // Employee Dashboard

    if (selectedMembership.role === 'employee') {
        return '/employee/dashboard';
    }

    // Access Denied

    return '/access-denied';
}

// =====================================================================================
// Export

export default getAuthenticatedRoute;