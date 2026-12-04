# Online School — Frontend

Frontend de una plataforma educativa orientada al estudio de la Cábala, diseñada para ofrecer cursos gratuitos, cursos de pago y suscripciones, con una experiencia de aprendizaje accesible y adaptable a diferentes dispositivos.

**Estado del proyecto:** en desarrollo — infraestructura de interfaz y sistema reutilizable de formularios.

## Índice

- [Objetivos](#objetivos)
- [Tecnologías](#tecnologías)
- [Instalación y ejecución](#instalación-y-ejecución)
- [Arquitectura](#arquitectura)
- [Funcionamiento arquitectónico](#funcionamiento-arquitectónico)
- [Sistema de diseño](#sistema-de-diseño)
- [Componentes reutilizables](#componentes-reutilizables)
- [Accesibilidad](#accesibilidad)
- [Verificaciones y pruebas](#verificaciones-y-pruebas)
- [Hoja de ruta](#hoja-de-ruta)

## Objetivos

- Construir una aplicación educativa modular, escalable y mantenible.
- Reutilizar componentes visuales y lógica de formularios mediante Atomic Design y custom hooks.
- Centralizar los estilos, las variables de diseño y las reglas responsive.
- Preparar la integración con el backend y la autenticación mediante correo electrónico y contraseña o Google, asociadas a una misma cuenta.
- Separar la presentación, la validación, la comunicación con la API y la gestión de sesiones.

## Tecnologías

| Tecnología | Responsabilidad | Estado |
| --- | --- | --- |
| React 19 | Construcción de interfaces y composición de componentes | Implementado |
| JavaScript (JSX, ES Modules) | Lenguaje de desarrollo | Implementado |
| Vite 8.4.0 | Servidor de desarrollo y compilación | Implementado |
| Sass / SCSS Modules | Estilos modulares y reutilizables | Implementado |
| ESLint | Análisis estático del código | Implementado |
| React Router DOM | Navegación y enrutamiento | Instalado; protección de rutas pendiente |
| Poppins e Inter | Sistema tipográfico | Implementado |
| React Hook Form | Gestión de formularios | Próxima etapa |
| Zod | Validación mediante esquemas | Próxima etapa |
| @hookform/resolvers | Integración de validaciones con formularios | Próxima etapa |

## Instalación y ejecución

### Requisitos

- Node.js en una versión compatible con la versión de Vite declarada en `package.json`.
- npm y Git.

### Desarrollo local

Desde la carpeta que contiene `package.json`:

```bash
npm ci
npm run dev
```

Abrir `http://localhost:5173/` o la dirección indicada por Vite. Si no existe un archivo `package-lock.json`, utilizar `npm install` en lugar de `npm ci`.

### Scripts disponibles

| Comando | Descripción |
| --- | --- |
| `npm run dev` | Inicia el servidor de desarrollo con HMR. |
| `npm run lint` | Ejecuta ESLint. |
| `npm run build` | Genera la compilación de producción en `dist/`. |
| `npm run preview` | Permite revisar localmente la compilación de producción. |

## Arquitectura

El frontend aplica **Atomic Design** para organizar la interfaz y una separación de responsabilidades para la lógica compartida. Se prevé complementar esta estructura con una arquitectura orientada a funcionalidades (*Feature-Based Architecture*) a medida que se construyan los dominios de autenticación, cursos y suscripciones.

### Estructura de archivos en esta etapa

```text
online-school/
├── public/
├── src/
│   ├── app/
│   │   ├── App.jsx
│   │   └── App.scss
│   ├── assets/
│   ├── components/
│   │   ├── atoms/
│   │   │   ├── button/       # Button.jsx + Button.module.scss
│   │   │   ├── checkbox/     # Checkbox.jsx + Checkbox.module.scss
│   │   │   ├── errorText/
│   │   │   ├── helperText/
│   │   │   ├── input/
│   │   │   ├── label/
│   │   │   ├── select/
│   │   │   ├── spinner/
│   │   │   └── textarea/
│   │   ├── molecules/
│   │   │   ├── formField/
│   │   │   ├── passwordField/
│   │   │   ├── checkboxField/
│   │   │   ├── selectField/
│   │   │   └── textareaField/
│   │   ├── organisms/
│   │   └── templates/
│   ├── hooks/
│   │   └── useField.js
│   ├── router/
│   │   └── AppRouter.jsx
│   ├── sass/
│   │   ├── abstracts/
│   │   │   ├── _breakpoints.scss
│   │   │   ├── _mixins.scss
│   │   │   ├── _form-field.scss
│   │   │   └── _index.scss
│   │   └── base/
│   │       ├── _variables.scss
│   │       ├── _reset.scss
│   │       └── _typography.scss
│   ├── index.scss
│   └── main.jsx
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

El árbol representa los archivos y directorios principales trabajados hasta esta etapa; no es un inventario exhaustivo del repositorio. Los organismos y templates constituyen niveles de composición previstos para las funcionalidades de la plataforma.

### Separación de responsabilidades

| Nivel | Responsabilidad |
| --- | --- |
| Atoms | Controles individuales de interfaz sin reglas de negocio. |
| Molecules | Composición de controles, etiquetas, ayuda y errores. |
| Organisms | Secciones funcionales completas, como formularios de autenticación (en desarrollo futuro). |
| Templates | Distribución general de las vistas. |
| Pages | Composición de vistas asociadas a rutas (previsto). |
| Hooks | Lógica reutilizable de React, independiente de la presentación. |
| Sass abstracts | Breakpoints y reglas de estilos compartidas. |
| Sass base | Variables globales, reset y tipografías. |
| Router | Organización de la navegación; guardas de autenticación previstas. |

## Funcionamiento arquitectónico

### 1. Flujo de renderización actual

```mermaid
flowchart TD
    A[index.html] --> B[main.jsx]
    B --> C[App.jsx]
    B --> D[index.scss]
    C --> E[Formulario de integración provisional]
    E --> F[Moléculas]
    F --> G[Átomos]
    F --> H[useField.js]
    G --> I[Controles HTML nativos]
    D --> J[Estilos globales]
    F --> K[SCSS Modules]
    G --> K
    K --> L[Mixins y Design Tokens]
```

`main.jsx` monta la aplicación React y carga los estilos globales. En esta etapa, `App.jsx` funciona como entorno de integración manual de los componentes. Las moléculas componen los átomos y consumen la lógica reutilizable de `useField`. Los estilos específicos permanecen encapsulados mediante SCSS Modules.

### 2. Flujo de datos de un formulario

```mermaid
flowchart TD
    A[Usuario interactúa con un campo] --> B[Control HTML nativo]
    B --> C[Átomo]
    C --> D[Molécula]
    D --> E[onChange del formulario]
    E --> F[Estado de React]
    F --> G[Validación demostrativa]
    G --> H[Props value, checked, error]
    H --> D
    D --> I[useField: IDs y accesibilidad]
    D --> J[Renderización de Label, control, ayuda y error]
```

El formulario superior administra los valores y las validaciones de la prueba. Las moléculas reciben los resultados mediante props y no realizan peticiones HTTP ni implementan reglas de negocio. Para campos de texto y selección simple se utiliza `event.target.value`; para checkboxes, `event.target.checked`.

La validación actual es demostrativa: no equivale a un registro real ni sustituye la validación del servidor.

### 3. Composición de una molécula

```mermaid
flowchart TD
    A[FormField] --> B[Label]
    A --> C[Input]
    A --> D[HelperText]
    A --> E[ErrorText]
    A --> F[useField]
    A --> G[endAdornment opcional]
    H[PasswordField] --> A
    H --> I[Estado de visibilidad]
    I --> C
    G --> J[Button Mostrar / Ocultar]
```

`PasswordField` reutiliza `FormField` y agrega un botón mediante la propiedad `endAdornment`. El estado de visibilidad modifica el tipo del mismo input entre `password` y `text`, conservando su valor. El botón utiliza `type="button"` para no enviar accidentalmente el formulario.

### 4. Lógica compartida: useField

`src/hooks/useField.js` centraliza:

- Generación de identificadores mediante `useId` de React, con posibilidad de recibir un ID personalizado.
- Identificadores de mensajes de ayuda, errores y contador de caracteres.
- Estados derivados `hasError` y `hasHelper`.
- Construcción de `aria-describedby`, incluyendo referencias externas cuando corresponda.

```mermaid
flowchart LR
    A[FormField] --> H[useField]
    B[CheckboxField] --> H
    C[SelectField] --> H
    D[TextareaField] --> H
    E[PasswordField] --> A
    H --> I[Identificadores y referencias accesibles]
```

El hook no controla los valores del formulario, no valida reglas de negocio ni se comunica con la API. `TextareaField` mantiene su lógica específica de contador y admite valores gestionados externamente o internamente.

### 5. Arquitectura de autenticación prevista

El siguiente diagrama representa el objetivo de integración, **no funcionalidades implementadas actualmente en el frontend**.

```mermaid
flowchart TD
    U[Usuario] --> R[Registro / Login tradicional]
    U --> G[Continuar con Google]
    R --> H[React Hook Form]
    H --> Z[Zod + Resolver]
    Z --> S[Auth Service]
    G --> S
    S --> A[API Client]
    A --> B[Backend de autenticación]
    B --> C[Cuenta única e identidades vinculadas]
    C --> P[AuthProvider]
    P --> Q{Sesión y autorización}
    Q -->|Permitido| T[Rutas privadas]
    Q -->|Sin sesión| L[Login]
```

La vinculación de identidades, verificación de credenciales y autorización real corresponderán al backend. Las guardas de rutas del frontend serán una medida de navegación y experiencia de usuario, no una frontera de seguridad.

## Sistema de diseño

El sistema visual utiliza una paleta oscura con naranja como color de acción, tipografías Poppins e Inter y variables CSS centralizadas.

| Archivo | Responsabilidad |
| --- | --- |
| `_variables.scss` | Colores, tipografías, dimensiones, espaciados, radios y transiciones. |
| `_breakpoints.scss` | Puntos de ruptura centralizados. |
| `_mixins.scss` | Utilidades responsive, hover y movimiento reducido. |
| `_form-field.scss` | Mixins compartidos para distribución, estados y mensajes de campos. |
| `_index.scss` | Exportación de módulos Sass mediante `@forward`. |
| `_reset.scss` | Normalización de estilos globales. |
| `_typography.scss` | Configuración tipográfica. |

Ejemplo de consumo de reglas compartidas:

```scss
@use "../../../sass/abstracts" as responsive;

.field {
    @include responsive.field-layout;
}

.invalid {
    @include responsive.field-invalid;
    @include responsive.field-high-contrast;
}

.errorMessage {
    @include responsive.field-error-message;
}
```

La estrategia responsive es Mobile First, combinando Grid, Flexbox, dimensiones fluidas y breakpoints reutilizables. El objetivo de compatibilidad abarca desde 320 px de ancho hasta pantallas Full HD y 4K, sin ampliar artificialmente los controles en función del tamaño del monitor.

Los mixins reducen la duplicación del código fuente; no garantizan una reducción del tamaño del CSS compilado.

## Componentes reutilizables

### Átomos

| Componente | Función |
| --- | --- |
| Button | Variantes, tamaños, carga y estado deshabilitado. |
| Input | Entrada de texto y otros tipos de campos HTML. |
| Label | Etiquetas asociadas a los controles. |
| ErrorText | Presentación de mensajes de validación. |
| HelperText | Información complementaria. |
| Spinner | Indicador reutilizable de carga. |
| Checkbox | Selección booleana y estado parcial. |
| Select | Selección de opciones mediante controles nativos. |
| Textarea | Entrada de texto multilínea. |

### Moléculas

| Componente | Composición y comportamiento |
| --- | --- |
| FormField | Input, Label, ayuda, errores y slot opcional. |
| PasswordField | FormField con control de visibilidad de contraseña. |
| CheckboxField | Checkbox con etiqueta interactiva y mensajes asociados. |
| SelectField | Select con etiqueta, opciones, ayuda y validación. |
| TextareaField | Textarea con ayuda, errores y contador opcional. |

### Ejemplos de uso

```jsx
<FormField
    name="email"
    label="Correo electrónico"
    type="email"
    autoComplete="email"
    helperText="Introduce tu correo electrónico."
    error={errors.email}
    required
/>

<PasswordField
    name="password"
    label="Contraseña"
    autoComplete="new-password"
    required
/>

<SelectField
    name="country"
    label="País de residencia"
    placeholder="Selecciona tu país"
    defaultValue=""
    options={[
        { value: 'US', label: 'Estados Unidos' },
        { value: 'VE', label: 'Venezuela' }
    ]}
/>

<TextareaField
    name="biography"
    label="Biografía"
    maxLength={300}
    showCounter
/>

<CheckboxField
    name="acceptedTerms"
    label="Acepto los términos y condiciones"
    required
/>
```

Los fragmentos presuponen los imports de las moléculas y un objeto `errors` con mensajes de validación cuando se utiliza. Los países y campos mostrados son ejemplos de interfaz, no un contrato definitivo de registro.

## Accesibilidad

La implementación incorpora controles HTML nativos, asociación de etiquetas mediante `id` y `htmlFor`, atributos `aria-invalid` y `aria-describedby`, estados de foco visible, reglas de alto contraste y preferencias de movimiento reducido.

Los mensajes de ayuda y error se relacionan con sus respectivos controles. Los estilos compartidos permiten ocultar visualmente mensajes vacíos cuando el elemento permanece montado.

Se han comprobado manualmente etiquetas y referencias de accesibilidad en Chrome DevTools. Queda pendiente confirmar que `aria-invalid` se actualiza correctamente en todos los campos durante la validación y revisar las advertencias observadas en el navegador. Estas comprobaciones no constituyen una certificación de accesibilidad.

## Verificaciones y pruebas

Última verificación técnica reportada para la infraestructura de formularios (3 de diciembre de 2026):

| Verificación | Resultado |
| --- | --- |
| ESLint | Sin errores reportados |
| Build de producción | Exitoso, 412 ms |
| Módulos transformados | 51 |
| JavaScript generado | 229.97 kB (72.02 kB gzip) |
| CSS generado | 30.68 kB (5.64 kB gzip) |
| Inicio del servidor de desarrollo | 147 ms |

Los tiempos y tamaños corresponden a una ejecución concreta y pueden variar según el entorno.

### Pruebas manuales

- Visualización de mensajes de error y ayuda.
- Mostrar y ocultar contraseña conservando su valor.
- Selección de países y checkboxes.
- Actualización del contador de caracteres.
- Composición simultánea de las cinco moléculas.
- Adaptación visual a un viewport móvil.
- Inspección de etiquetas e identificadores de accesibilidad.

La suite automatizada de pruebas unitarias, de integración y end-to-end todavía no está implementada. También queda pendiente completar la matriz de dispositivos y las comprobaciones con tecnologías de asistencia.

## Hoja de ruta

- [x] Configurar React, Vite, Sass y ESLint.
- [x] Establecer la estructura Atomic Design.
- [x] Implementar Design Tokens, tipografías y mixins responsive.
- [x] Construir nueve átomos y cinco moléculas de formularios.
- [x] Refactorizar la lógica compartida mediante `useField`.
- [x] Centralizar estilos de campos mediante mixins Sass.
- [x] Superar compilación y análisis estático de esta etapa.
- [ ] Completar pruebas de regresión y accesibilidad dinámica.
- [ ] Incorporar pruebas automatizadas.
- [ ] Confirmar instalación de React Hook Form, Zod y resolvers.
- [ ] Construir esquemas y formularios de registro e inicio de sesión.
- [ ] Configurar API Client y Auth Service.
- [ ] Implementar gestión de sesión y rutas públicas/privadas.
- [ ] Integrar autenticación con Google y vinculación de cuentas.
- [ ] Desarrollar catálogo, cursos, rutas de estudio y panel del estudiante.
- [ ] Integrar pagos, suscripciones y administración.

---

**Online School** · Frontend en desarrollo con enfoque en composición, mantenibilidad, accesibilidad y separación de responsabilidades.
