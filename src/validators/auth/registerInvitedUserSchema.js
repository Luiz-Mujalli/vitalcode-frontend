// =====================================================================================
// Imports

import { z } from 'zod';

// =====================================================================================
// Main Schema

const registerInvitedUserSchema = z.object({

    token: z.string()
        .regex(
            /^[a-fA-F0-9]{64}$/,
            'Link de convite inválido'
        ),

    nome: z.string()
        .trim()
        .min(2, 'Informe seu nome')
        .max(100, 'O nome deve ter no máximo 100 caracteres'),

    sobrenome: z.string()
        .trim()
        .min(2, 'Informe seu sobrenome')
        .max(100, 'O sobrenome deve ter no máximo 100 caracteres'),

    data_nascimento: z.iso.date({
        error: 'Informe uma data de nascimento válida'
    })
        .refine(
            value => value <= new Date().toISOString().slice(0, 10),
            'A data de nascimento não pode ser futura'
        ),

    email: z.string()
        .trim()
        .toLowerCase()
        .pipe(z.email({
            error: 'Informe um e-mail válido'
        })),

    password: z.string()
        .min(8, 'A senha deve ter pelo menos 8 caracteres')
        .max(128, 'A senha deve ter no máximo 128 caracteres'),

    confirmPassword: z.string()
        .min(1, 'Confirme sua senha')

}).strict().refine(
    data => data.password === data.confirmPassword,
    {
        message: 'As senhas não coincidem',
        path: ['confirmPassword']
    }
);

// =====================================================================================
// Export

export default registerInvitedUserSchema;