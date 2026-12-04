import { useState } from 'react';

import FormField from
    '../components/molecules/formField/FormField';

import PasswordField from
    '../components/molecules/passwordField/PasswordField';

import CheckboxField from
    '../components/molecules/checkboxField/CheckboxField';

import SelectField from
    '../components/molecules/selectField/SelectField';

import TextareaField from
    '../components/molecules/textareaField/TextareaField';

import Button from
    '../components/atoms/button/Button';

import './App.scss';


// ========================================
// TEST DATA
// ========================================

const countries = [

    { value: 'US', label: 'Estados Unidos' },
    { value: 'VE', label: 'Venezuela' },
    { value: 'CO', label: 'Colombia' },
    { value: 'AR', label: 'Argentina' },
    { value: 'ES', label: 'España' }

];


// ========================================
// APP
// ========================================

const App = () => {

    const [formData, setFormData] = useState({

        email: '',
        password: '',
        country: '',
        biography: '',
        acceptedTerms: false

    });

    const [submitted, setSubmitted] = useState(false);


    // ========================================
    // CHANGE HANDLER
    // ========================================

    const handleChange = (event) => {

        const {
            name,
            value,
            type,
            checked
        } = event.target;

        setFormData(previous => ({

            ...previous,

            [name]: type === 'checkbox'
                ? checked
                : value

        }));

    };


    // ========================================
    // TEST VALIDATIONS
    // ========================================

    const isEmailValid =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
            formData.email
        );


    const validationErrors = {

        email:
            !isEmailValid
                ? 'Introduce un correo electrónico válido.'
                : '',

        password:
            !formData.password
                ? 'La contraseña es obligatoria.'
                : '',

        country:
            !formData.country
                ? 'Debes seleccionar un país.'
                : '',

        biography:
            formData.biography.trim().length < 20
                ? 'Introduce al menos 20 caracteres.'
                : '',

        acceptedTerms:
            !formData.acceptedTerms
                ? 'Debes aceptar los términos y condiciones.'
                : ''

    };


    // ========================================
    // SUBMIT
    // ========================================

    const handleSubmit = (event) => {

        event.preventDefault();

        setSubmitted(true);

        const hasErrors = Object.values(
            validationErrors
        ).some(Boolean);

        if (hasErrors) return;

        console.log(
            'Prueba general de integración exitosa.'
        );

    };


    // ========================================
    // RENDER
    // ========================================

    return (

        <div className="layout">

            <form
                className="form-test"
                onSubmit={handleSubmit}
                noValidate
            >

                <h2>Prueba general de integración</h2>


                <FormField
                    name="email"
                    label="Correo electrónico"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    error={
                        submitted
                            ? validationErrors.email
                            : ''
                    }
                    autoComplete="email"
                    placeholder="correo@ejemplo.com"
                    required
                />


                <PasswordField
                    name="password"
                    label="Contraseña"
                    value={formData.password}
                    onChange={handleChange}
                    error={
                        submitted
                            ? validationErrors.password
                            : ''
                    }
                    autoComplete="new-password"
                    required
                />


                <SelectField
                    name="country"
                    label="País de residencia"
                    options={countries}
                    placeholder="Selecciona tu país"
                    value={formData.country}
                    onChange={handleChange}
                    error={
                        submitted
                            ? validationErrors.country
                            : ''
                    }
                    required
                />


                <TextareaField
                    name="biography"
                    label="Biografía"
                    value={formData.biography}
                    onChange={handleChange}
                    error={
                        submitted
                            ? validationErrors.biography
                            : ''
                    }
                    helperText="Cuéntanos un poco sobre ti."
                    placeholder="Escribe tu biografía..."
                    rows={4}
                    maxLength={300}
                    showCounter
                    required
                />


                <CheckboxField
                    name="acceptedTerms"
                    label="Acepto los términos y condiciones" 
                    checked={formData.acceptedTerms}
                    onChange={handleChange}
                    error={
                        submitted
                            ? validationErrors.acceptedTerms
                            : ''
                    }
                    required
                />


                <Button
                    type="submit"
                    size="large"
                    fullWidth
                >
                    Crear cuenta
                </Button>

            </form>

        </div>

    );

};

export default App;