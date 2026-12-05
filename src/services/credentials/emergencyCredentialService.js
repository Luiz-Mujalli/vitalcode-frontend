
// =====================================================================================
// Imports

import api from '../api';

// =====================================================================================
// List My Credentials

async function list(companyId, signal) {

    const response = await api.get(
        `/companies/${companyId}/credentials`,
        { signal }
    );

    return response.data.data;
}

// =====================================================================================
// Issue Emergency Credential

async function issue(companyId) {

    const response = await api.post(
        `/companies/${companyId}/credentials`
    );

    return response.data.data;
}

// =====================================================================================
// Revoke Emergency Credential

async function revoke(companyId, credentialId) {

    const response = await api.patch(
        `/companies/${companyId}/credentials/${credentialId}/revoke`
    );

    return response.data.data;
}

// =====================================================================================
// Export

const emergencyCredentialService = {
    list,
    issue,
    revoke
};

export default emergencyCredentialService;
