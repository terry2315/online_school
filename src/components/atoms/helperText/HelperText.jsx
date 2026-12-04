import styles from './HelperText.module.scss';

const HelperText = ({

    children,
    id,
    disabled = false,
    className = '',
    ...props

}) => {

    const helperClasses = [
        styles.helperClasses,
        disabled ? styles.disabled : '',
        className
    ].filter(Boolean).join(' ')


    return (
        <small
            {...props}
            id={id}
            className={helperClasses}
        >
            {children}
        </small>
    )
}

export default HelperText;