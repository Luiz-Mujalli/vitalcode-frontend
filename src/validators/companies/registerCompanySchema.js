// =====================================================================================
// Imports

import { z } from 'zod';

import validateCNPJ from '../../utils/validateCNPJ';

// =====================================================================================
// Registration Schema

const registerCompanySchema = z.object({

    // Company Data

    company: z.object({

        nome: z
            .string()
            .trim()
            .min(2, 'Informe o nome da empresa.'),

        cnpj: z
            .string()
            .min(1, 'Informe o CNPJ.')
            .refine(validateCNPJ, 'Informe um CNPJ válido.')
            .transform(value => value.replace(/\D/g, ''))

    }),

    // Administrator Data

    admin: z.object({

        nome: z
            .string()
            .trim()
            .min(2, 'Informe seu nome.'),

        sobrenome: z
            .string()
            .trim()
            .min(2, 'Informe seu sobrenome.'),

        data_nascimento: z
            .iso.date('Informe uma data de nascimento válida.')
            .refine(
                value => value <= new Date().toISOString().slice(0, 10),
                'A data de nascimento não pode ser futura.'
            ),

        email: z
            .string()
            .trim()
            .toLowerCase()
            .min(1, 'Informe seu e-mail.')
            .pipe(
                z.email('Informe um e-mail válido.')
            ),

        password: z
            .string()
            .min(8, 'A senha deve ter pelo menos 8 caracteres.')
            .max(128, 'A senha deve ter no máximo 128 caracteres.')

    }),

    // Password Confirmation

    confirmPassword: z
        .string()
        .min(1, 'Confirme sua senha.')

}).refine(

    data => data.admin.password === data.confirmPassword,

    {
        message: 'As senhas não coincidem.',
        path: ['confirmPassword']
    }

);

// =====================================================================================
// Export

export default registerCompanySchema;