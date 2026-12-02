// =====================================================================================
// Imports

import { z } from 'zod';

// =====================================================================================
// Login Schema

const loginSchema = z.object({
    email: z
        .string()
        .trim()
        .min(1, 'Informe seu e-mail.')
        .pipe(
            z.email('Informe um e-mail válido.')
        ),

    password: z
        .string()
        .min(1, 'Informe sua senha.')
});

// =====================================================================================
// Export

export default loginSchema;