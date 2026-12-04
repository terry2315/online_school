import { useState } from 'react';

import Textarea from '../../atoms/textarea/Textarea';
import Label from '../../atoms/label/Label';
import HelperText from '../../atoms/helperText/HelperText';
import ErrorText from '../../atoms/errorText/ErrorText';

import { useField } from '../../../hooks/useField';

import styles from './TextareaField.module.scss';

const TextareaField = ({

    id,
    name,
    label,
    error,
    helperText,
    value,
    defaultValue,
    onChange,
    rows = 4,
    maxLength,
    showCounter = false,
    required = false,
    disabled = false,
    className = '',
    textareaClassName = '',
    'aria-describedby': externalDescribedBy,
    ...props

}) => {

    // ========================================
    // VALUE MANAGEMENT
    // ========================================

    const [internalValue, setInternalValue] = useState(
        defaultValue ?? ''
    );

    const isControlled = value !== undefined;

    const currentValue = isControlled
        ? value ?? ''
        : internalValue;


    // ========================================
    // CHARACTER COUNTER
    // ========================================

    const characterCount = String(currentValue).length;

    const hasCounter =
        showCounter &&
        Number.isInteger(maxLength) &&
        maxLength >= 0;


    // ========================================
    // FIELD ACCESSIBILITY
    // ========================================

    const {

        fieldId,
        helperId,
        errorId,
        counterId,
        hasError,
        hasHelper,
        describedBy

    } = useField({

        id,
        error,
        helperText,
        externalDescribedBy,
        hasCounter

    });


    // ========================================
    // DYNAMIC CLASSES
    // ========================================

    const fieldClasses = [

        styles.field,
        hasError ? styles.invalid : '',
        disabled ? styles.disabled : '',
        className

    ].filter(Boolean).join(' ');


    // ========================================
    // EVENTS
    // ========================================

    const handleChange = (event) => {

        if (!isControlled) {

            setInternalValue(event.target.value);

        }

        onChange?.(event);

    };


    // ========================================
    // RENDER
    // ========================================

    return (

        <div className={fieldClasses}>

            {label && (

                <Label
                    htmlFor={fieldId}
                    required={required}
                    disabled={disabled}
                >
                    {label}
                </Label>

            )}


            <Textarea
                {...props}
                id={fieldId}
                name={name}
                rows={rows}
                value={currentValue}
                maxLength={maxLength}
                onChange={handleChange}
                required={required}
                disabled={disabled}
                invalid={hasError}
                aria-describedby={describedBy}
                className={textareaClassName}
            />


            {(hasHelper || hasCounter) && (

                <div className={styles.information}>

                    {hasHelper && (

                        <HelperText
                            id={helperId}
                            disabled={disabled}
                        >
                            {helperText}
                        </HelperText>

                    )}


                    {hasCounter && (

                        <span
                            id={counterId}
                            className={styles.counter}
                        >
                            {characterCount}/{maxLength}
                        </span>

                    )}

                </div>

            )}


            <ErrorText
                id={errorId}
                className={styles.errorMessage}
            >
                {error || ''}
            </ErrorText>

        </div>

    );

};

export default TextareaField;