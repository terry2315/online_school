import styles from './Spinner.module.scss';

const Spinner = ({

    size = 'medium',
    label = 'Cargando...',
    decorative = false,
    className = '',
    ...props

}) => {

    const spinnerClasses = [

        styles.spinner,
        styles[size],
        className

    ].filter(Boolean).join(' ');

    return (

        <span
            {...props}
            className={spinnerClasses}
            role={decorative ? undefined : 'status'}
            aria-label={decorative ? undefined : label}
            aria-hidden={decorative ? true : undefined}
        />

    );

};

export default Spinner;