import { useId, useState } from 'react';

import { useTranslation } from 'react-i18next';


// ========================================
// COMPONENTS
// ========================================

import FormField from '../formField/FormField';

import Button from '../../atoms/button/Button';


// ========================================
// PASSWORD FIELD
// ========================================

const PasswordField = ({

    id,

    name = 'password',

    label,

    autoComplete = 'current-password',

    disabled = false,

    className = '',

    ...props

}) => {

    // ========================================
    // INTERNATIONALIZATION
    // ========================================

    const { t } = useTranslation([
        'common',
        'auth'
    ]);


    // ========================================
    // STATE
    // ========================================

    const [isVisible, setIsVisible] = useState(false);


    // ========================================
    // ACCESSIBILITY
    // ========================================

    const generatedId = useId();

    const inputId = id || generatedId;


    // ========================================
    // RESOLVED LABEL
    // ========================================

    const resolvedLabel =
        label ?? t('auth:login.password');


    // ========================================
    // TOGGLE PASSWORD VISIBILITY
    // ========================================

    const handleToggleVisibility = () => {

        setIsVisible(previousValue => !previousValue);

    };


    // ========================================
    // RENDER
    // ========================================

    return (

        <FormField

            {...props}

            id={inputId}

            name={name}

            label={resolvedLabel}

            type={isVisible ? 'text' : 'password'}

            autoComplete={autoComplete}

            disabled={disabled}

            className={className}

            endAdornment={

                <Button

                    type="button"

                    variant="ghost"

                    size="small"

                    disabled={disabled}

                    onClick={handleToggleVisibility}

                    aria-label={
                        t('auth:password.toggleVisibility')
                    }

                    aria-pressed={isVisible}

                    aria-controls={inputId}

                >

                    <span aria-hidden="true">

                        {
                            isVisible

                                ? t('common:actions.hide')

                                : t('common:actions.show')
                        }

                    </span>

                </Button>

            }

        />

    );

};

export default PasswordField;