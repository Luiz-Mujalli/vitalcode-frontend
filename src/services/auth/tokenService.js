// =====================================================================================
// Configuration

const TOKEN_KEY = 'vitalcode_access_token';

// =====================================================================================
// Get Token

function getToken() {
    return sessionStorage.getItem(TOKEN_KEY);
}

// =====================================================================================
// Set Token

function setToken(token) {
    sessionStorage.setItem(TOKEN_KEY, token);
}

// =====================================================================================
// Remove Token

function removeToken() {
    sessionStorage.removeItem(TOKEN_KEY);
}

// =====================================================================================
// Export

const tokenService = {
    getToken,
    setToken,
    removeToken
};

export default tokenService;