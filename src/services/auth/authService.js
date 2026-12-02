// =====================================================================================
// Imports

import api from '../api';

// =====================================================================================
// Login

async function login({ email, password }) {
    const response = await api.post('/auth/login', {
        email,
        password
    });

    return response.data;
}

// =====================================================================================
// Authenticated User

async function me(token) {
    const response = await api.get('/auth/me', {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    return response.data.data;
}

// =====================================================================================
// Export

const authService = {
    login,
    me
};

export default authService;