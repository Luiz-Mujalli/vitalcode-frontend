// =====================================================================================
// Imports

import api from '../api';

// =====================================================================================
// List Employees

async function list(companyId, search = '', signal) {

    const response = await api.get(
        `/companies/${companyId}/employees`,
        {
            params: { search },
            signal
        }
    );

    return response.data.employees;
}

// =====================================================================================
// Get Employee

async function show(companyId, employeeId) {

    const response = await api.get(
        `/companies/${companyId}/employees/${employeeId}`
    );

    return response.data.employee;
}

// =====================================================================================
// Deactivate Employee

async function deactivate(companyId, employeeId) {

    const response = await api.patch(
        `/companies/${companyId}/employees/${employeeId}/deactivate`
    );

    return response.data;
}

// =====================================================================================
// Export

const employeesService = {
    list,
    show,
    deactivate
};

export default employeesService;