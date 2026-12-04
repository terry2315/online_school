import Input from '../../atoms/input/Input';
import Label from '../../atoms/label/Label';
import HelperText from '../../atoms/helperText/HelperText';
import ErrorText from '../../atoms/errorText/ErrorText';

import { useField } from '../../../hooks/useField';

import styles from './FormField.module.scss';

const FormField = ({

    label,
    id,
    name,
    type = 'text',
    error,
    helperText,
    required = false,
    disabled = false,
    className = '',
    inputClassName = '',
    endAdornment,
    'aria-describedby': externalDescribedBy,
    ...props

}) => {

    const {
        fieldId,
        helperId,
        errorId,
        hasError,
        hasHelper,
        describedBy
    } = useField({
        id,
        error,
        helperText,
        externalDescribedBy
    });

    const fieldClasses = [
        styles.field,
        hasError ? styles.invalid : '',
        disabled ? styles.disabled : '',
        className
    ].filter(Boolean).join(' ');

    const inputWrapperClasses = [
        styles.inputWrapper,
        endAdornment ? styles.hasEndAdornment : ''
    ].filter(Boolean).join(' ');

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

            <div className={inputWrapperClasses}>

                <Input
                    {...props}
                    id={fieldId}
                    name={name}
                    type={type}
                    required={required}
                    disabled={disabled}
                    invalid={hasError}
                    aria-describedby={describedBy}
                    className={inputClassName}
                />

                {endAdornment && (
                    <div className={styles.endAdornment}>
                        {endAdornment}
                    </div>
                )}

            </div>

            {hasHelper && (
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

export default FormField;