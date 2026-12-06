import styles from './Input.module.scss';

const Input = ({

    type = 'text',
    invalid = false,
    disabled = false,
    className = '',
    ...props

}) => {

    const inputClasses = [

        styles.input,
        invalid ? styles.invalid : '',
        className

    ].filter(Boolean).join(' ');

    return (

        <input
            {...props}
            type={type}
            disabled={disabled}
            aria-invalid={invalid}
            className={inputClasses}
        />

    );

};

export default Input;