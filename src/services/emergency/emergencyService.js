// =====================================================================================
// Imports

import axios from 'axios';

// =====================================================================================
// Emergency API Configuration

const emergencyApi = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
    timeout: 15000,
    withCredentials: false
});

// =====================================================================================
// Get Emergency Information

async function getInformation(token, signal) {

    const response = await emergencyApi.get(
        `/emergency/${encodeURIComponent(token)}`,
        { signal }
    );

    return response.data.data;

}

// =====================================================================================
// Export

const emergencyService = {
    getInformation
};

export default emergencyService;