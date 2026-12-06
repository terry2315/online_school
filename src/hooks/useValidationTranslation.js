import { useTranslation } from 'react-i18next';


// ========================================
// VALIDATION TRANSLATION
// ========================================

export const useValidationTranslation = () => {

    const { t } = useTranslation('validation');


    const translateError = (
        error,
        interpolation = {}
    ) => {

        if (!error?.message) {

            return undefined;

        }


        return t(

            error.message,

            {
                ...interpolation,

                defaultValue: t('general.invalid')

            }

        );

    };


    return {

        translateError

    };

};