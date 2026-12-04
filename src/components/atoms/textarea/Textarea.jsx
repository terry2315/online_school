import styles from './Textarea.module.scss';

const Textarea = ({

    rows = 4,
    resize = 'vertical',
    invalid = false,
    disabled = false,
    readOnly = false,
    className = '',
    ...props

}) => {

    const resizeClasses = {
        none: styles.resizeNone,
        vertical: styles.resizeVertical
    };

    const textareaClasses = [
        styles.textarea,
        resizeClasses[resize] ?? styles.resizeVertical,
        invalid ? styles.invalid : '',
        className
    ].filter(Boolean).join(' ');

    return (
        <textarea
            {...props}
            rows={rows}
            disabled={disabled}
            readOnly={readOnly}
            aria-invalid={invalid}
            className={textareaClasses}
        />
    );
};

export default Textarea;