import { useMemo } from 'react';

import { getCountryOptions } from '../utils/getCountryOptions';


// ========================================
// USE COUNTRIES
// ========================================

export const useCountries = (language = 'es') => {

    const countryOptions = useMemo(() => getCountryOptions(language), [language]);

    return countryOptions;

};