import styles from './Button.module.scss';
import { Spinner } from '../spinner/Spinner';

const Button = ({

    children,
    type = 'button',
    variant = 'primary',
    size = 'medium',
    disabled = false,
    isLoading = false,
    fullWidth = false,
    className = '',
    ...props

}) => {

    const buttonClass = [
        styles.button,
        styles[variant],
        styles[size],
        fullWidth ? styles.fullWidth : '',
        className
    ].filter(Boolean).join(' ');

    return (
        <button
            {...props}
            type={type}
            disabled={disabled || isLoading}
            aria-busy={isLoading}
            className={buttonClass}
        >

            {isLoading && (
                <Spinner
                    size='small'
                    variant='inherit'
                    decorative
                />
            )}
            {children}
        </button>
    )
}

export default Button;
