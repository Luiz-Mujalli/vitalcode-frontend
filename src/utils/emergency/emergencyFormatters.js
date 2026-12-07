// =====================================================================================
// Format Clinical Information

export function formatClinicalInformation(value) {

    if (typeof value !== 'string' || !value.trim()) {
        return 'Não informado';
    }

    return value.trim();

}

// =====================================================================================
// Parse Birth Date

function parseBirthDate(value) {

    if (
        typeof value !== 'string' ||
        !/^\d{4}-\d{2}-\d{2}$/.test(value)
    ) {
        return null;
    }

    const [year, month, day] = value
        .split('-')
        .map(Number);

    const date = new Date(year, month - 1, day);

    if (
        date.getFullYear() !== year ||
        date.getMonth() !== month - 1 ||
        date.getDate() !== day ||
        date > new Date()
    ) {
        return null;
    }

    return { year, month, day };

}

// =====================================================================================
// Format Birth Date

export function formatBirthDate(value) {

    const birthDate = parseBirthDate(value);

    if (!birthDate) {
        return 'Não informada';
    }

    const { year, month, day } = birthDate;

    return [
        String(day).padStart(2, '0'),
        String(month).padStart(2, '0'),
        year
    ].join('/');

}

// =====================================================================================
// Calculate Age

export function calculateAge(value) {

    const birthDate = parseBirthDate(value);

    if (!birthDate) {
        return null;
    }

    const today = new Date();

    const { year, month, day } = birthDate;

    let age = today.getFullYear() - year;

    const currentMonth = today.getMonth() + 1;
    const currentDay = today.getDate();

    const birthdayHasNotOccurred =
        currentMonth < month ||
        (
            currentMonth === month &&
            currentDay < day
        );

    if (birthdayHasNotOccurred) {
        age--;
    }

    return age;

}

// =====================================================================================
// Format Emergency Phone

export function formatEmergencyPhone(value) {

    if (typeof value !== 'string' || !value.trim()) {
        return 'Não informado';
    }

    const phone = value.trim();
    const digits = phone.replace(/\D/g, '');

    // Preserve International Phone Numbers

    if (phone.startsWith('+')) {
        return phone;
    }

    // Format Brazilian Mobile Phone

    if (digits.length === 11) {
        return digits.replace(
            /^(\d{2})(\d{5})(\d{4})$/,
            '($1) $2-$3'
        );
    }

    // Format Brazilian Landline Phone

    if (digits.length === 10) {
        return digits.replace(
            /^(\d{2})(\d{4})(\d{4})$/,
            '($1) $2-$3'
        );
    }

    return phone;

}

// =====================================================================================
// Generate Emergency Phone Link

export function getEmergencyPhoneHref(value) {

    if (typeof value !== 'string') {
        return null;
    }

    const phone = value.trim();

    if (!/^\+?[\d()\s-]+$/.test(phone)) {
        return null;
    }

    const digits = phone.replace(/\D/g, '');

    if (digits.length < 10 || digits.length > 15) {
        return null;
    }

    const normalizedPhone = phone.startsWith('+')
        ? `+${digits}`
        : digits;

    return `tel:${normalizedPhone}`;

}