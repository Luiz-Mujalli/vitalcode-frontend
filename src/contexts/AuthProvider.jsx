// =====================================================================================
// Imports

import {
    useState,
    useEffect,
    useCallback
} from 'react';

import AuthContext from './AuthContext';

import authService from '../services/auth/authService';
import tokenService from '../services/auth/tokenService';
import membershipService from '../services/auth/membershipService';

// =====================================================================================
// Membership Resolution

function resolveMembership(memberships, savedMembershipId = null) {

    if (memberships.length === 1) {
        return memberships[0].id;
    }

    if (savedMembershipId !== null) {

        const membership = memberships.find(
            (membership) =>
                String(membership.id) === String(savedMembershipId)
        );

        if (membership) {
            return membership.id;
        }
    }

    return null;
}

// =====================================================================================
// Main Component

function AuthProvider({ children }) {

    // States

    const [user, setUser] = useState(null);

    const [memberships, setMemberships] = useState([]);

    const [activeMembershipId, setActiveMembershipId] =
        useState(null);

    const [isLoading, setIsLoading] = useState(true);

    const [sessionError, setSessionError] = useState(null);

    // Authentication Status

    const isAuthenticated = Boolean(user);

    // Active Membership

    const activeMembership = memberships.find(
        (membership) =>
            String(membership.id) === String(activeMembershipId)
    ) ?? null;

    // =================================================================================
    // Clear Active Membership

    const clearActiveMembership = useCallback(() => {

        membershipService.removeMembershipId();

        setActiveMembershipId(null);

    }, []);

    // =================================================================================
    // Select Membership

    function selectMembership(membershipId) {

        const membership = memberships.find(
            (membership) =>
                String(membership.id) === String(membershipId)
        );

        if (!membership) {
            return null;
        }

        membershipService.setMembershipId(membership.id);

        setActiveMembershipId(membership.id);

        return membership;
    }

    // =================================================================================
    // Apply Session

    const applySession = useCallback((
        data,
        savedMembershipId = null
    ) => {

        const currentMemberships = data.memberships;

        const resolvedMembershipId = resolveMembership(
            currentMemberships,
            savedMembershipId
        );

        setUser(data.user);

        setMemberships(currentMemberships);

        setActiveMembershipId(resolvedMembershipId);

        setSessionError(null);

        if (resolvedMembershipId !== null) {

            membershipService.setMembershipId(
                resolvedMembershipId
            );

        } else {

            membershipService.removeMembershipId();
        }

    }, []);

    // =================================================================================
    // Logout

    const logout = useCallback(() => {

        tokenService.removeToken();

        clearActiveMembership();

        setUser(null);
        setMemberships([]);
        setSessionError(null);
        setIsLoading(false);

    }, [clearActiveMembership]);

    // =================================================================================
    // Unauthorized Event

    useEffect(() => {

        function handleUnauthorized() {
            logout();
        }

        window.addEventListener(
            'vitalcode:unauthorized',
            handleUnauthorized
        );

        return () => {

            window.removeEventListener(
                'vitalcode:unauthorized',
                handleUnauthorized
            );
        };

    }, [logout]);

    // =================================================================================
    // Restore Session

    useEffect(() => {

        let cancelled = false;

        async function restoreSession() {

            const token = tokenService.getToken();

            if (!token) {

                membershipService.removeMembershipId();

                setIsLoading(false);

                return;
            }

            try {

                const data = await authService.me(token);

                if (
                    cancelled ||
                    tokenService.getToken() !== token
                ) {
                    return;
                }

                applySession(
                    data,
                    membershipService.getMembershipId()
                );

            } catch (error) {

                if (
                    cancelled ||
                    tokenService.getToken() !== token
                ) {
                    return;
                }

                if (error.response?.status === 401) {

                    logout();

                } else {

                    setSessionError(
                        'Não foi possível verificar sua sessão. Tente novamente.'
                    );
                }

            } finally {

                if (!cancelled) {
                    setIsLoading(false);
                }
            }
        }

        restoreSession();

        return () => {
            cancelled = true;
        };

    }, [logout, applySession]);

    // =================================================================================
    // Login

    async function login(credentials) {

        const data = await authService.login(credentials);

        tokenService.setToken(data.token);

        membershipService.removeMembershipId();

        applySession(data);

        return data;
    }

    // =================================================================================
    // Refresh Session

    const refreshSession = useCallback(async () => {

        const token = tokenService.getToken();

        if (!token) {
            return null;
        }

        const data = await authService.me(token);

        if (tokenService.getToken() !== token) {
            return null;
        }

        applySession(
            data,
            membershipService.getMembershipId()
        );

        return data;

    }, [applySession]);

    // =================================================================================
    // Context Value

    const value = {
        user,
        memberships,
        activeMembershipId,
        activeMembership,
        isAuthenticated,
        isLoading,
        sessionError,
        login,
        logout,
        selectMembership,
        clearActiveMembership,
        refreshSession
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
}

// =====================================================================================
// Export

export default AuthProvider;