export const REGEX = Object.freeze({

    first_name: /^[\p{L}]+(?:[ '\u2019-][\p{L}]+)*$/u,

    last_name: /^[\p{L}]+(?:[ '\u2019-][\p{L}]+)*$/u,

    email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,

    phone: /^\+[1-9]\d{1,14}$/,

    country: /^[A-Z]{2}$/,

    birthDate: /^\d{4}-\d{2}-\d{2}$/,

    password: /\p{L}/u

});