import { useId } from 'react';

export const useField = ({

    id,
    error,
    helperText,
    externalDescribedBy,
    hasCounter = false

} = {}) => {

    const generatedId = useId();

    const fieldId = id ?? generatedId;

    const helperId = `${fieldId}-helper`;
    const errorId = `${fieldId}-error`;
    const counterId = `${fieldId}-counter`;

    const hasError = Boolean(error);

    const hasHelper = Boolean(helperText);

    const describedBy = [

        externalDescribedBy,
        hasHelper ? helperId : '',
        hasError ? errorId : '',
        hasCounter ? counterId : ''

    ].filter(Boolean).join(' ') || undefined;


    return {

        fieldId,
        helperId,
        errorId,
        counterId,
        hasError,
        hasHelper,
        describedBy

    };

};