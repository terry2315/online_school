import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import esValidation from '../locales/es/validation.json';
import enValidation from '../locales/en/validation.json';


// ========================================
// CONSTANTS
// ========================================

import {

    DEFAULT_LANGUAGE,

    SUPPORTED_LANGUAGES,

    LANGUAGE_STORAGE_KEY

} from '../constants/languages.constants';


// ========================================
// UTILITIES
// ========================================

import {
    syncDocumentLanguage
} from '../utils/syncDocumentLanguage';


// ========================================
// SPANISH TRANSLATIONS
// ========================================

import esCommon from '../locales/es/common.json';

import esAuth from '../locales/es/auth.json';


// ========================================
// ENGLISH TRANSLATIONS
// ========================================

import enCommon from '../locales/en/common.json';

import enAuth from '../locales/en/auth.json';


// ========================================
// TRANSLATION RESOURCES
// ========================================

const resources = {
    es: {
        common: esCommon,
        auth: esAuth,
        validation: esValidation
    },

    en: {
        common: enCommon,
        auth: enAuth,
        validation: enValidation
    }
};


// ========================================
// DOCUMENT SYNCHRONIZATION
// ========================================

i18n.on('languageChanged', () => {

    syncDocumentLanguage(i18n);

});


// ========================================
// I18NEXT INITIALIZATION
// ========================================

export const i18nReady = i18n

    .use(LanguageDetector)

    .use(initReactI18next)

    .init({

        resources,


        // Supported languages

        supportedLngs: SUPPORTED_LANGUAGES,

        fallbackLng: DEFAULT_LANGUAGE,

        load: 'languageOnly',


        // Namespaces

        ns: ['common', 'auth', 'validation'],

        defaultNS: 'common',


        // Language detection

        detection: {

            order: [

                'localStorage',

                'navigator'

            ],

            caches: ['localStorage'],

            lookupLocalStorage: LANGUAGE_STORAGE_KEY

        },


        // React escapes text rendered through JSX.

        interpolation: {

            escapeValue: false

        },


        // Development diagnostics

        debug: false

    })

    .then(() => {

        syncDocumentLanguage(i18n);

    });


// ========================================
// EXPORT
// ========================================

export default i18n;