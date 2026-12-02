// =====================================================================================
// Imports

import { useContext } from 'react';

import AuthContext from '../contexts/AuthContext';

// =====================================================================================
// Authentication Hook

function useAuth() {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error(
            'useAuth deve ser utilizado dentro de AuthProvider.'
        );
    }

    return context;
}

// =====================================================================================
// Export

export default useAuth;