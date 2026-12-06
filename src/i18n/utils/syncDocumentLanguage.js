import { DEFAULT_LANGUAGE } from '../constants/languages.constants';


// ========================================
// SYNCHRONIZE HTML DOCUMENT LANGUAGE
// ========================================

export const syncDocumentLanguage = (i18nInstance) => {

    if (typeof document === 'undefined') {

        return;

    }


    const language =

        i18nInstance.resolvedLanguage ||

        DEFAULT_LANGUAGE;


    document.documentElement.lang = language;


    document.documentElement.dir =

        i18nInstance.dir(language);

};