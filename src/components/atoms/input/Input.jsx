import styles from './Input.module.scss';

const Input = ({

    type = 'text',
    invalid = false,
    className = '',
    ...props

}) => {
    return (

        <input
            {...props}
            type={type}
            aria-invalid={invalid}
            className={[
                styles.input,
                invalid ? styles.invalid : '',
                className
            ].filter(Boolean).join(' ')}
        />

    )
}

export default Input;
