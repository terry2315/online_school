import styles from './Label.module.scss'

const Label = ({
    children,
    htmlFor,
    required = false,
    disabled = false,
    className = '',
    ...props
}) => {

    const labelClasses = [
        styles.label,
        disabled ? styles.disabled : '',
        className
    ].filter(Boolean).join(' ')

    return (
        <label
            {...props}
            htmlFor={htmlFor}
            className={labelClasses}
        >
            {children}

            {required && (
                <span
                    className={styles.required}
                    aria-hidden="true"
                >
                    *
                </span>
            )}
        </label>
    )
}

export default Label;