// =====================================================================================
// Imports

import api from '../api';

// =====================================================================================
// Get My Clinical Profile

async function getMyProfile(signal) {

    const response = await api.get(
        '/clinical-profile/me',
        { signal }
    );

    return response.data.data;
}

// =====================================================================================
// Get Clinical Profile Status

async function getStatus(signal) {

    const response = await api.get(
        '/clinical-profile/me/status',
        { signal }
    );

    return response.data.data;
}

// =====================================================================================
// Create Clinical Profile

async function create(profileData) {

    const response = await api.post(
        '/clinical-profile/me',
        profileData
    );

    return response.data.data;
}

// =====================================================================================
// Update Clinical Profile

async function update(profileData) {

    const response = await api.patch(
        '/clinical-profile/me',
        profileData
    );

    return response.data.data;
}

// =====================================================================================
// Export

const clinicalProfileService = {
    getMyProfile,
    getStatus,
    create,
    update
};

export default clinicalProfileService;