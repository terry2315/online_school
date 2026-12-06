import { validateBirthDate } from './validateBirthDate';

export const calculateAge = (
    birthDate,
    today = new Date()
) => {

    // ========================================
    // BIRTH DATE VALIDATION
    // ========================================

    if (!validateBirthDate(birthDate, today)) {
        return null;
    }


    // ========================================
    // DATE CONVERSION
    // ========================================

    const birth = new Date(`${birthDate}T00:00:00.000Z`);


    // ========================================
    // INITIAL AGE CALCULATION
    // ========================================

    let age = today.getUTCFullYear() - birth.getUTCFullYear();


    // ========================================
    // MONTH DIFFERENCE
    // ========================================

    const monthDifference = today.getUTCMonth() - birth.getUTCMonth();


    // ========================================
    // BIRTHDAY VERIFICATION
    // ========================================

    const hasNotHadBirthday =

        monthDifference < 0 ||

        (
            monthDifference === 0 &&

            today.getUTCDate() <
            birth.getUTCDate()
        );


    // ========================================
    // AGE ADJUSTMENT
    // ========================================

    if (hasNotHadBirthday) {
        age--;
    }

    return age;

};