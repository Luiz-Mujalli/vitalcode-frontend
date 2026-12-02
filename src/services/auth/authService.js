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
// Invited User Registration

async function registerInvitedUser(data) {

    const payload = {
        token: data.token,
        nome: data.nome,
        sobrenome: data.sobrenome,
        data_nascimento: data.data_nascimento,
        email: data.email,
        password: data.password
    };

    const response = await api.post(
        '/invitations/register',
        payload
    );

    return response.data;

}

// =====================================================================================
// Export

const authService = {
    login,
    me,
    registerInvitedUser
};

export default authService;