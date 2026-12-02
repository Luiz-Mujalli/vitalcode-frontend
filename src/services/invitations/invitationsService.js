// =====================================================================================
// Imports

import api from '../api';

// =====================================================================================
// List Company Invitations

async function list(companyId, signal) {

    const response = await api.get(
        `/companies/${companyId}/invitations`,
        { signal }
    );

    return response.data.data;
}

// =====================================================================================
// Create Invitation

async function create(companyId, invitationData) {

    const response = await api.post(
        `/companies/${companyId}/invitations`,
        invitationData
    );

    return response.data.data;
}

// =====================================================================================
// Export

const invitationsService = {
    list,
    create
};

export default invitationsService;