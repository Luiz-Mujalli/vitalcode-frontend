// =====================================================================================
// Configuration

const MEMBERSHIP_KEY = 'vitalcode_active_membership';

// =====================================================================================
// Get Membership

function getMembershipId() {
    return sessionStorage.getItem(MEMBERSHIP_KEY);
}

// =====================================================================================
// Set Membership

function setMembershipId(membershipId) {
    sessionStorage.setItem(
        MEMBERSHIP_KEY,
        String(membershipId)
    );
}

// =====================================================================================
// Remove Membership

function removeMembershipId() {
    sessionStorage.removeItem(MEMBERSHIP_KEY);
}

// =====================================================================================
// Export

const membershipService = {
    getMembershipId,
    setMembershipId,
    removeMembershipId
};

export default membershipService;