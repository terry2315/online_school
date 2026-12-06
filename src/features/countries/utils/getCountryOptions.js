import countries from '../config/countries.config';


// ========================================
// GET LOCALIZED COUNTRY OPTIONS
// ========================================

export const getCountryOptions = (language = 'es') => {

    // ========================================
    // NORMALIZE LANGUAGE
    // ========================================

    const locale = typeof language === 'string'

        ? language
            .trim()
            .toLowerCase()
            .split('-')[0]

        : 'es';


    // ========================================
    // RESOLVE SUPPORTED LANGUAGE
    // ========================================
    const supportedLocale =

        countries.getSupportedLanguages().includes(locale)

            ? locale

            : 'es';


    // ========================================
    // GET COUNTRY NAMES
    // ========================================

    const countryNames = countries.getNames(

        supportedLocale,

        {
            select: 'official'
        }

    );


    // ========================================
    // LOCALIZED SORTING
    // ========================================

    const collator = new Intl.Collator(

        supportedLocale,

        {
            sensitivity: 'base'
        }

    );


    // ========================================
    // BUILD COUNTRY OPTIONS
    // ========================================

    return Object.entries(countryNames)

        .map(([code, name]) => ({

            value: code,

            label: name

        }))

        .sort((first, second) =>

            collator.compare(
                first.label,
                second.label
            )

        );

};