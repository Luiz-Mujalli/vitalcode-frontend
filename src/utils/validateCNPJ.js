// =====================================================================================
// CNPJ Validation

function validateCNPJ(value) {
    const cnpj = value.replace(/\D/g, '');

    // Validate Length

    if (cnpj.length !== 14) {
        return false;
    }

    // Reject Repeated Digits

    if (/^(\d)\1+$/.test(cnpj)) {
        return false;
    }

    // Calculate Verification Digit

    function calculateDigit(base, weights) {
        const sum = base
            .split('')
            .reduce((total, digit, index) => {
                return total + Number(digit) * weights[index];
            }, 0);

        const remainder = sum % 11;

        return remainder < 2 ? 0 : 11 - remainder;
    }

    // First Verification Digit

    const firstDigit = calculateDigit(
        cnpj.slice(0, 12),
        [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2]
    );

    // Second Verification Digit

    const secondDigit = calculateDigit(
        cnpj.slice(0, 12) + firstDigit,
        [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2]
    );

    return (
        firstDigit === Number(cnpj[12]) &&
        secondDigit === Number(cnpj[13])
    );
}

// =====================================================================================
// Export

export default validateCNPJ;