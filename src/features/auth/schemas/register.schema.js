import { z } from 'zod';

import { REGEX } from '../../../constants/regex';

import { AUTH_VALIDATION } from '../constants/auth.constants';

import { birthDateSchema } from './birthDate.schema';

import { passwordSchema } from './password.schema';

import {
    isValidCountry
} from '../../countries/utils/isValidCountry';


// ========================================
// REGISTER SCHEMA
// ========================================

export const registerSchema = z.object({

    // ========================================
    // FIRST NAME
    // ========================================

    first_name: z
        .string({
            error: 'validation:general.invalid'
        })
        .trim()
        .min(
            1,
            'validation:firstName.required'
        )
        .min(
            AUTH_VALIDATION.NAME_MIN_LENGTH,
            'validation:firstName.minLength'
        )
        .max(
            AUTH_VALIDATION.NAME_MAX_LENGTH,
            'validation:firstName.maxLength'
        )
        .regex(
            REGEX.first_name,
            'validation:firstName.invalid'
        ),


    // ========================================
    // LAST NAME
    // ========================================

    last_name: z
        .string({
            error: 'validation:general.invalid'
        })
        .trim()
        .min(
            1,
            'validation:lastName.required'
        )
        .min(
            AUTH_VALIDATION.NAME_MIN_LENGTH,
            'validation:lastName.minLength'
        )
        .max(
            AUTH_VALIDATION.NAME_MAX_LENGTH,
            'validation:lastName.maxLength'
        )
        .regex(
            REGEX.last_name,
            'validation:lastName.invalid'
        ),


    // ========================================
    // EMAIL
    // ========================================

    email: z
        .string({
            error: 'validation:general.invalid'
        })
        .trim()
        .min(
            1,
            'validation:email.required'
        )
        .max(
            AUTH_VALIDATION.EMAIL_MAX_LENGTH,
            'validation:email.maxLength'
        )
        .regex(
            REGEX.email,
            'validation:email.invalid'
        )
        .toLowerCase(),


    // ========================================
    // BIRTH DATE
    // ========================================

    birthDate: birthDateSchema,


    // ========================================
    // PASSWORD
    // ========================================

    password: passwordSchema,


    // ========================================
    // CONFIRM PASSWORD
    // ========================================

    confirmPassword: z
        .string({
            error: 'validation:general.invalid'
        })
        .min(
            1,
            'validation:confirmPassword.required'
        ),


    // ========================================
    // PHONE
    // ========================================

    phone: z
        .string({
            error: 'validation:general.invalid'
        })
        .trim()
        .refine(
            value => (
                value === '' ||
                REGEX.phone.test(value)
            ),
            {
                message: 'validation:phone.invalid'
            }
        )
        .transform(
            value => value === '' ? undefined : value
        )
        .optional(),


    // ========================================
    // COUNTRY
    // ========================================

    country: z
        .string({
            error: 'validation:general.invalid'
        })
        .trim()
        .toUpperCase()
        .refine(
            value => (
                value === '' ||
                isValidCountry(value)
            ),
            {
                message: 'validation:country.invalid'
            }
        )
        .transform(
            value => value === '' ? undefined : value
        )
        .optional(),


    // ========================================
    // TERMS AND CONDITIONS
    // ========================================

    acceptedTerms: z
        .boolean({
            error: 'validation:acceptedTerms.required'
        })
        .refine(
            value => value === true,
            {
                message: 'validation:acceptedTerms.required'
            }
        )

})


    // ========================================
    // CROSS-FIELD VALIDATIONS
    // ========================================

    .superRefine((data, context) => {

        if (
            data.confirmPassword &&
            data.password !== data.confirmPassword
        ) {

            context.addIssue({

                code: 'custom',

                path: ['confirmPassword'],

                message: 'validation:confirmPassword.mismatch'

            });

        }

    });