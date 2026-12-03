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
// List Received Invitations

async function listMyInvitations(signal) {

    const response = await api.get(
        '/invitations/my',
        { signal }
    );

    return response.data.data;

}

// =====================================================================================
// Accept Invitation

async function acceptInvitation(invitationId) {

    const response = await api.post(
        `/invitations/${invitationId}/accept`
    );

    return response.data.data;

}

// =====================================================================================
// Decline Invitation

async function declineInvitation(invitationId) {

    const response = await api.post(
        `/invitations/${invitationId}/decline`
    );

    return response.data.data;

}

// =====================================================================================
// Export

const invitationsService = {
    list,
    create,
    listMyInvitations,
    acceptInvitation,
    declineInvitation
};

export default invitationsService;