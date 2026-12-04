import { useCallback } from 'react';

import styles from './Checkbox.module.scss';

const Checkbox = ({

    invalid = false,
    disabled = false,
    indeterminate = false,
    className = '',
    ref,
    ...props

}) => {

    const checkboxRef = useCallback((element) => {

        if (element) {
            element.indeterminate = indeterminate;
        }

        if (typeof ref === 'function') {
            return ref(element);
        }

        if (ref) {
            ref.current = element;
        }

    }, [indeterminate, ref]);

    const checkboxClasses = [
        styles.checkbox,
        invalid ? styles.invalid : '',
        className
    ].filter(Boolean).join(' ');

    return (
        <input
            {...props}
            ref={checkboxRef}
            type="checkbox"
            disabled={disabled}
            aria-invalid={invalid}
            className={checkboxClasses}
        />
    );
};

export default Checkbox;