import { z } from 'zod';

import { REGEX } from '../../../constants/regex';

import {
    validateBirthDate
} from '../../../utils/date/validateBirthDate';

import {
    calculateAge
} from '../../../utils/date/calculateAge';

import {
    AUTH_VALIDATION
} from '../constants/auth.constants';


// ========================================
// BIRTH DATE SCHEMA
// ========================================

export const birthDateSchema = z
    .string({
        error: 'validation:general.invalid'
    })
    .superRefine((birthDate, context) => {

        const today = new Date();


        // ========================================
        // REQUIRED
        // ========================================

        if (!birthDate.trim()) {

            context.addIssue({

                code: 'custom',

                message: 'validation:birthDate.required'

            });

            return;

        }


        // ========================================
        // DATE FORMAT
        // ========================================

        if (!REGEX.birthDate.test(birthDate)) {

            context.addIssue({

                code: 'custom',

                message: 'validation:birthDate.invalidFormat'

            });

            return;

        }


        // ========================================
        // REAL DATE VALIDATION
        // ========================================

        if (!validateBirthDate(birthDate, today)) {

            context.addIssue({

                code: 'custom',

                message: 'validation:birthDate.invalid'

            });

            return;

        }


        // ========================================
        // AGE CALCULATION
        // ========================================

        const age = calculateAge(birthDate, today);

        if (age === null) {

            context.addIssue({

                code: 'custom',

                message: 'validation:birthDate.calculationError'

            });

            return;

        }


        // ========================================
        // MINIMUM AGE
        // ========================================

        if (age < AUTH_VALIDATION.MIN_AGE) {

            context.addIssue({

                code: 'custom',

                message: 'validation:birthDate.minAge'

            });

            return;

        }


        // ========================================
        // MAXIMUM AGE
        // ========================================

        if (age > AUTH_VALIDATION.MAX_AGE) {

            context.addIssue({

                code: 'custom',

                message: 'validation:birthDate.maxAge'

            });

        }

    });