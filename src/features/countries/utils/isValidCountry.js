import countries from '../config/countries.config';
import { REGEX } from '../../../constants/regex';

// ========================================
// VALIDATE ISO ALPHA-2 COUNTRY CODE
// ========================================

export const isValidCountry = (country) => {

    // Data type validation

    if (typeof country !== 'string') {

        return false;

    }


    // ISO Alpha-2 format validation

    if (!REGEX.country.test(country)) {

        return false;

    }


    // Country code validation

    return countries.isValid(country);

};