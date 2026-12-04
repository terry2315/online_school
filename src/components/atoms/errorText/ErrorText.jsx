import styles from './ErrorText.module.scss';

const ErrorText = ({

    children,
    id,
    className = '',
    ...props

}) => {

    const errorClass = [
        styles.error,
        className
    ].filter(Boolean).join(' ')

    return (
        <span
            id={id}
            aria-live='polite'
            {...props}
            className={errorClass}
        >
            {children}
        </span>
    )
}

export default ErrorText;
