import { z } from 'zod';
import { REGEX } from '../../../constants/regex';
import { AUTH_VALIDATION } from '../constants/auth.constants';


// ========================================
// PASSWORD SCHEMA
// ========================================

export const passwordSchema = z
    .string({
        error: 'validation:general.invalid'
    })
    .superRefine((password, context) => {

        // ========================================
        // PASSWORD LENGTH
        // ========================================

        const length = Array.from(password).length;


        // ========================================
        // REQUIRED
        // ========================================

        if (length === 0) {

            context.addIssue({

                code: 'custom',

                message: 'validation:password.required'

            });

            return;

        }


        // ========================================
        // MINIMUM LENGTH
        // ========================================

        if (length < AUTH_VALIDATION.PASSWORD_MIN_LENGTH) {

            context.addIssue({

                code: 'custom',

                message: 'validation:password.minLength'

            });

            return;

        }


        // ========================================
        // MAXIMUM LENGTH
        // ========================================

        if (length > AUTH_VALIDATION.PASSWORD_MAX_LENGTH) {

            context.addIssue({

                code: 'custom',

                message: 'validation:password.maxLength'

            });

            return;

        }


        // ========================================
        // LETTER VALIDATION
        // ========================================

        if (!REGEX.password.test(password)) {

            context.addIssue({

                code: 'custom',

                message: 'validation:password.requiresLetter'

            });

        }

    });