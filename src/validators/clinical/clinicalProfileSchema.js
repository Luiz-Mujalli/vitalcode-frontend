// =====================================================================================
// Imports

import { z } from 'zod';

// =====================================================================================
// Blood Types

export const bloodTypes = [
    'A+',
    'A-',
    'B+',
    'B-',
    'AB+',
    'AB-',
    'O+',
    'O-',
    'Não sei'
];

// =====================================================================================
// Optional Clinical Text

const optionalClinicalText = z.string()
    .trim()
    .max(
        5000,
        'O campo deve possuir no máximo 5000 caracteres.'
    )
    .transform(value => value === '' ? null : value);

// =====================================================================================
// Emergency Contact Name

const emergencyContactName = z.string()
    .trim()
    .max(
        150,
        'O nome deve possuir no máximo 150 caracteres.'
    )
    .refine(
        value => value === '' || value.length >= 2,
        {
            message: 'Informe pelo menos 2 caracteres.'
        }
    )
    .transform(value => value === '' ? null : value);

// =====================================================================================
// Emergency Contact Phone

const emergencyContactPhone = z.string()
    .trim()
    .refine(
        value =>
            value === '' ||
            /^\+?[0-9()\s-]{10,20}$/.test(value),
        {
            message: 'Informe um telefone de emergência válido.'
        }
    )
    .transform(value => value === '' ? null : value);

// =====================================================================================
// Clinical Profile Schema

const clinicalProfileSchema = z.object({

    tipo_sanguineo: z.enum([
        '',
        ...bloodTypes
    ]).transform(value => value === '' ? null : value),

    alergias: optionalClinicalText,

    medicamentos: optionalClinicalText,

    doencas: optionalClinicalText,

    cirurgias: optionalClinicalText,

    contato_emergencia_nome: emergencyContactName,

    contato_emergencia_telefone: emergencyContactPhone

}).strict();

// =====================================================================================
// Export

export default clinicalProfileSchema;