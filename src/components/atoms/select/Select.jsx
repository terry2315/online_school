import styles from './Select.module.scss';

const Select = ({

    options = [],
    placeholder,
    children,
    invalid = false,
    disabled = false,
    className = '',
    ...props

}) => {

    const selectClasses = [
        styles.select,
        invalid ? styles.invalid : '',
        className
    ].filter(Boolean).join(' ');

    return (

        <select
            {...props}
            disabled={disabled}
            aria-invalid={invalid}
            className={selectClasses}
        >

            {placeholder && !props.multiple && (
                <option value="" disabled>
                    {placeholder}
                </option>
            )}

            {options.map(({ value, label, disabled }) => (

                <option
                    key={value}
                    value={value}
                    disabled={disabled}
                >
                    {label}
                </option>

            ))}

            {children}

        </select>

    );
};

export default Select;