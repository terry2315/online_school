import { useId } from 'react';

import Select from '../../atoms/select/Select';
import Label from '../../atoms/label/Label';
import HelperText from '../../atoms/helperText/HelperText';
import ErrorText from '../../atoms/errorText/ErrorText';

import styles from './SelectField.module.scss';

const SelectField = ({

    id,
    name,
    label,
    options = [],
    placeholder,
    error,
    helperText,
    required = false,
    disabled = false,
    className = '',
    selectClassName = '',
    'aria-describedby': externalDescribedBy,
    ...props

}) => {

    const generatedId = useId();

    const selectId = id ?? generatedId;

    const helperId = `${selectId}-helper`;

    const errorId = `${selectId}-error`;

    const hasError = Boolean(error);


    const describedBy = [
        externalDescribedBy,
        helperText ? helperId : '',
        hasError ? errorId : ''
    ].filter(Boolean).join(' ') || undefined;


    const fieldClasses = [
        styles.field,
        hasError ? styles.invalid : '',
        disabled ? styles.disabled : '',
        className
    ].filter(Boolean).join(' ');

    return (

        <div className={fieldClasses}>

            {label && (

                <Label
                    htmlFor={selectId}
                    required={required}
                    disabled={disabled}
                >
                    {label}
                </Label>

            )}


            <Select
                {...props}
                id={selectId}
                name={name}
                options={options}
                placeholder={placeholder}
                required={required}
                disabled={disabled}
                invalid={hasError}
                aria-describedby={describedBy}
                className={selectClassName}
            />


            {helperText && (

                <HelperText
                    id={helperId}
                    disabled={disabled}
                >
                    {helperText}
                </HelperText>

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

export default SelectField;