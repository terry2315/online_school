import countries from 'i18n-iso-countries';

import es from 'i18n-iso-countries/langs/es.json';
import en from 'i18n-iso-countries/langs/en.json';


// ========================================
// REGISTER SUPPORTED LOCALES
// ========================================

countries.registerLocale(es);

countries.registerLocale(en);


// ========================================
// EXPORT
// ========================================

export default countries;