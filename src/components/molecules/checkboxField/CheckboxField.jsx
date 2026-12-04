import Checkbox from '../../atoms/checkbox/Checkbox';
import Label from '../../atoms/label/Label';
import HelperText from '../../atoms/helperText/HelperText';
import ErrorText from '../../atoms/errorText/ErrorText';

import { useField } from '../../../hooks/useField';

import styles from './CheckboxField.module.scss';

const CheckboxField = ({

    id,
    name,
    label,
    error,
    helperText,
    required = false,
    disabled = false,
    indeterminate = false,
    className = '',
    checkboxClassName = '',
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


    return (

        <div className={fieldClasses}>

            <Label
                htmlFor={fieldId}
                disabled={disabled}
                className={styles.control}
            >

                <Checkbox
                    {...props}
                    id={fieldId}
                    name={name}
                    required={required}
                    disabled={disabled}
                    indeterminate={indeterminate}
                    invalid={hasError}
                    aria-describedby={describedBy}
                    className={checkboxClassName}
                />

                <span className={styles.labelText}>

                    {label}

                    {required && (

                        <span
                            className={styles.required}
                            aria-hidden="true"
                        >
                            {' *'}
                        </span>

                    )}

                </span>

            </Label>


            {hasHelper && (

                <HelperText
                    id={helperId}
                    disabled={disabled}
                    className={styles.helperMessage}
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

export default CheckboxField;