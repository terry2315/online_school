import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useTranslation } from 'react-i18next';
// ========================================
// SCHEMAS
// ========================================
import { registerSchema } from '../features/auth/schemas/register.schema';
// ========================================
// CONSTANTS
// ========================================
import { AUTH_VALIDATION } from '../features/auth/constants/auth.constants';
import { LANGUAGE_OPTIONS, DEFAULT_LANGUAGE } from '../i18n/constants/languages.constants';
// ========================================
// CUSTOM HOOKS
// ========================================
import { useCountries } from '../features/countries/hooks/useContries';
// ========================================
// MOLECULES
// ========================================
import FormField from
    '../components/molecules/formField/FormField';

import PasswordField from
    '../components/molecules/passwordField/PasswordField';

import SelectField from
    '../components/molecules/selectField/SelectField';

import CheckboxField from
    '../components/molecules/checkboxField/CheckboxField';

import { useValidationTranslation } from '../hooks/useValidationTranslation';


// ========================================
// ATOMS
// ========================================

import Button from
    '../components/atoms/button/Button';


// ========================================
// STYLES
// ========================================

import './App.scss';


// ========================================
// DEFAULT VALUES
// ========================================

const defaultValues = {

    first_name: '',
    last_name: '',
    email: '',
    birthDate: '',
    password: '',
    confirmPassword: '',
    phone: '',
    country: '',
    acceptedTerms: false

};


// ========================================
// VALIDATION INTERPOLATION
// ========================================

const nameLimits = {
    min: AUTH_VALIDATION.NAME_MIN_LENGTH,
    max: AUTH_VALIDATION.NAME_MAX_LENGTH
};

const passwordLimits = {
    min: AUTH_VALIDATION.PASSWORD_MIN_LENGTH,
    max: AUTH_VALIDATION.PASSWORD_MAX_LENGTH
};

const ageLimits = {
    min: AUTH_VALIDATION.MIN_AGE,
    max: AUTH_VALIDATION.MAX_AGE
};

const emailLimits = {
    max: AUTH_VALIDATION.EMAIL_MAX_LENGTH
};


// ========================================
// APP
// ========================================

const App = () => {

    // ========================================
    // INTERNATIONALIZATION
    // ========================================

    const { t, i18n } = useTranslation([
        'auth',
        'common'
    ]);

    const { translateError } = useValidationTranslation();

    const currentLanguage =
        i18n.resolvedLanguage || DEFAULT_LANGUAGE;


    // ========================================
    // COUNTRY OPTIONS
    // ========================================

    const countryOptions = useCountries(currentLanguage);


    // ========================================
    // REACT HOOK FORM
    // ========================================

    const {

        register,
        handleSubmit,
        reset,
        trigger,
        getFieldState,

        formState: {

            errors,
            isSubmitting,
            isDirty,
            isValid

        }

    } = useForm({

        resolver: zodResolver(registerSchema),

        mode: 'onTouched',

        defaultValues

    });


    // ========================================
    // LANGUAGE CHANGE
    // ========================================

    const handleLanguageChange = (event) => {

        const language = event.target.value;

        void i18n.changeLanguage(language);

    };


    // ========================================
    // PASSWORD CONFIRMATION VALIDATION
    // ========================================

    const handlePasswordChange = () => {

        const confirmation =
            getFieldState('confirmPassword');

        if (
            confirmation.isTouched ||
            confirmation.invalid
        ) {

            void trigger('confirmPassword');

        }

    };


    // ========================================
    // SUBMIT
    // ========================================

    const onSubmit = async () => {

        // Simulated HTTP request

        await new Promise(resolve => {

            setTimeout(resolve, 2500);

        });


        // Avoid logging personal information
        // and credentials.

        console.log(
            t('auth:register.success')
        );

    };


    // ========================================
    // RENDER
    // ========================================

    return (

        <div className="layout">

            <form
                className="form-test"
                onSubmit={handleSubmit(onSubmit)}
                noValidate
            >

                {/* LANGUAGE SELECTOR */}

                <SelectField
                    label={t('common:language.label')}
                    name="languagePreference"
                    options={LANGUAGE_OPTIONS}
                    value={currentLanguage}
                    autoComplete="off"
                    onChange={handleLanguageChange}
                />


                {/* FORM TITLE */}

                <h2>
                    {t('auth:register.title')}
                </h2>


                {/* PERSONAL INFORMATION */}

                <div className="form-row">

                    <FormField
                        label={t('auth:register.firstName')}

                        placeholder={t('auth:register.firstNamePlaceholder')}

                        autoComplete="given-name"

                        error={translateError(errors.first_name, nameLimits)}

                        {...register('first_name')}

                        required
                    />


                    <FormField
                        label={t('auth:register.lastName')}

                        placeholder={
                            t('auth:register.lastNamePlaceholder')
                        }

                        autoComplete="family-name"

                        error={translateError(errors.last_name, nameLimits)}

                        {...register('last_name')}

                        required
                    />

                </div>


                {/* EMAIL */}

                <FormField
                    label={t('auth:register.email')}

                    type="email"

                    placeholder={
                        t('auth:register.emailPlaceholder')
                    }

                    autoComplete="email"

                    error={translateError(errors.email, emailLimits)}

                    {...register('email')}

                    required
                />


                {/* BIRTH DATE */}

                <FormField
                    label={t('auth:register.birthDate')}

                    type="date"

                    autoComplete="off"

                    max={
                        new Date()
                            .toISOString()
                            .slice(0, 10)
                    }

                    helperText={
                        t('auth:register.birthDateHelper', ageLimits)
                    }

                    error={translateError(errors.birthDate, ageLimits)}

                    {...register('birthDate')}

                    required
                />


                {/* PASSWORD */}

                <PasswordField
                    label={t('auth:register.password')}

                    placeholder={
                        t('auth:register.passwordPlaceholder')
                    }

                    autoComplete="new-password"

                    helperText={
                        t('auth:register.passwordHelper', passwordLimits)
                    }

                    error={translateError(errors.password, passwordLimits)}

                    {...register('password', {

                        onChange: handlePasswordChange

                    })}

                    required
                />


                {/* CONFIRM PASSWORD */}

                <PasswordField
                    label={
                        t('auth:register.confirmPassword')
                    }

                    placeholder={
                        t('auth:register.confirmPasswordPlaceholder')
                    }

                    autoComplete="new-password"

                    error={translateError(errors.confirmPassword)}

                    {...register('confirmPassword')}

                    required
                />


                {/* OPTIONAL INFORMATION */}

                <div className="form-row">

                    {/* COUNTRY */}

                    <SelectField
                        label={t('auth:register.country')}

                        placeholder={
                            t('auth:register.countryPlaceholder')
                        }

                        options={countryOptions}

                        autoComplete="country"

                        error={translateError(errors.country)}

                        {...register('country')}
                    />


                    {/* PHONE */}

                    <FormField
                        label={t('auth:register.phone')}

                        type="tel"

                        autoComplete="tel"

                        placeholder="+12025550123"

                        helperText={
                            t('auth:register.phoneHelper')
                        }

                        error={translateError(errors.phone)}

                        {...register('phone')}
                    />

                </div>


                {/* TERMS AND CONDITIONS */}

                <CheckboxField
                    label={
                        t('auth:register.acceptedTerms')
                    }

                    error={translateError(errors.acceptedTerms)}

                    {...register('acceptedTerms')}

                    required
                />


                {/* SUBMIT BUTTON */}

                <Button
                    type="submit"
                    size="large"
                    isLoading={isSubmitting}
                    fullWidth
                >

                    {t('auth:register.submit')}

                </Button>


                {/* RESET BUTTON */}

                <Button
                    type="button"
                    variant="secondary"
                    onClick={() => reset()}
                    disabled={isSubmitting}
                    fullWidth
                >

                    {t('auth:register.reset')}

                </Button>


                {/* DEBUG INFORMATION */}

                <div className="form-debug">

                    <p>
                        {t('common:debug.isDirty')}:
                        {' '}
                        {
                            isDirty
                                ? t('common:boolean.yes')
                                : t('common:boolean.no')
                        }
                    </p>

                    <p>
                        {t('common:debug.isValid')}:
                        {' '}
                        {
                            isValid
                                ? t('common:boolean.yes')
                                : t('common:boolean.no')
                        }
                    </p>

                    <p>
                        {t('common:debug.isSubmitting')}:
                        {' '}
                        {
                            isSubmitting
                                ? t('common:boolean.yes')
                                : t('common:boolean.no')
                        }
                    </p>

                </div>

            </form>

        </div>

    );

};

export default App;
