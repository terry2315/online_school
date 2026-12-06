// ========================================
// SUPPORTED LANGUAGES
// ========================================

export const LANGUAGES = Object.freeze({

    ES: 'es',

    EN: 'en'

});


// ========================================
// DEFAULT LANGUAGE
// ========================================

export const DEFAULT_LANGUAGE = LANGUAGES.ES;


// ========================================
// SUPPORTED LANGUAGE CODES
// ========================================

export const SUPPORTED_LANGUAGES = Object.freeze(

    Object.values(LANGUAGES)

);


// ========================================
// LANGUAGE OPTIONS
// ========================================

export const LANGUAGE_OPTIONS = Object.freeze([

    Object.freeze({

        value: LANGUAGES.ES,

        label: 'Español'

    }),

    Object.freeze({

        value: LANGUAGES.EN,

        label: 'English'

    })

]);


// ========================================
// LANGUAGE STORAGE
// ========================================

export const LANGUAGE_STORAGE_KEY = 'onlineSchool.language';