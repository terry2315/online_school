import { useState, useId } from 'react';

import FormField from '../formField/FormField';
import Button from '../../atoms/button/Button';

import styles from './PasswordField.module.scss';

const PasswordField = ({

    id,
    name = 'password',
    label = 'Contraseña',
    autoComplete = 'current-password',
    disabled = false,
    className = '',
    ...props

}) => {

    const [isVisible, setIsVisible] = useState(false);

    const generatedId = useId();

    const inputId = id ?? generatedId;

    const toggleVisibility = () => {
        setIsVisible(previous => !previous);
    };

    const passwordClasses = [
        styles.passwordField,
        className
    ].filter(Boolean).join(' ');

    return (

        <FormField
            {...props}
            id={inputId}
            name={name}
            label={label}
            type={isVisible ? 'text' : 'password'}
            autoComplete={autoComplete}
            disabled={disabled}
            className={passwordClasses}
            endAdornment={

                <Button
                    type="button"
                    variant="ghost"
                    size="small"
                    disabled={disabled}
                    onClick={toggleVisibility}
                    aria-label="Mostrar contraseña"
                    aria-pressed={isVisible}
                    aria-controls={inputId}
                    className={styles.visibilityButton}
                >

                    <span aria-hidden="true">
                        {isVisible ? 'Ocultar' : 'Mostrar'}
                    </span>

                </Button>

            }
        />

    );
};

export default PasswordField;