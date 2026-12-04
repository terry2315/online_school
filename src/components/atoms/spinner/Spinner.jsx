import styles from './Spinner.module.scss';

export const Spinner = ({

    size = 'mediun',
    variant = 'primary',
    label = 'Cargando...',
    decorative = false,
    className = '',
    ...props

}) => {

    const spinnerClass = [
        styles.spinner,
        styles[size] ?? styles.medium,
        styles[variant] ?? styles.primary,
        className
    ].filter(Boolean).join(' ')

    return (
        <span
            {...props}
            className={spinnerClass}
            role={decorative ? true : undefined}
        >
            {
                !decorative && (
                    <span className={styles.srOnly}>
                        {label}
                    </span>
                )
            }
        </span>
    )
}
