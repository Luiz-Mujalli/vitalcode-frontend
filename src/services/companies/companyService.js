// =====================================================================================
// Imports

import api from '../api';

// =====================================================================================
// Company Registration

async function registerCompany({ company, admin }) {

    const response = await api.post('/companies/register', {
        company,
        admin
    });

    return response.data;
}

// =====================================================================================
// Export

const companyService = {
    registerCompany
};

export default companyService;