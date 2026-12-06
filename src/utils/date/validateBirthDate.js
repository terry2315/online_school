import { REGEX } from '../../constants/regex';

export const validateBirthDate = (
    birthDate,
    today = new Date()
) => {

    // ========================================
    // DATA TYPE VALIDATION
    // ========================================

    if (typeof birthDate !== 'string') {

        return false;

    }


    // ========================================
    // DATE FORMAT VALIDATION
    // ========================================

    if (!REGEX.birthDate.test(birthDate)) {

        return false;

    }


    // ========================================
    // DATE CONVERSION
    // ========================================

    const date = new Date(
        `${birthDate}T00:00:00.000Z`
    );


    // ========================================
    // INVALID DATE
    // ========================================

    if (Number.isNaN(date.getTime())) {

        return false;

    }


    // ========================================
    // REAL DATE VALIDATION
    // ========================================

    const normalizedDate = date
        .toISOString()
        .slice(0, 10);

    if (normalizedDate !== birthDate) {

        return false;

    }


    // ========================================
    // CURRENT DATE VALIDATION
    // ========================================

    if (
        !(today instanceof Date) ||
        Number.isNaN(today.getTime())
    ) {

        return false;

    }


    // ========================================
    // FUTURE DATE VALIDATION
    // ========================================

    const currentDate = today
        .toISOString()
        .slice(0, 10);

    if (birthDate > currentDate) {

        return false;

    }


    return true;

};