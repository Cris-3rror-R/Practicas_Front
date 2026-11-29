// Tipo de dato: Number
let n = 123;
n = 12.345;
    // Valor Infinity: Representa el infinito
    alert(1 / 0); // Infinity
    alert(Infinity); // Infinity

    // Valor NaN: Representa un error de calculo
    alert("no es un numero" / 2);
    alert(NaN + 1); // NaN
    alert(NaN * 3); // NaN
    alert("No es un numero" / 2 - 1); // NaN

// Tipo de dato: BigInt
const bigInt = 1234567890123456789012345678901234567890n;
alert(bigInt); // 1234567890123456789012345678901234567890

// Tipo de dato: String
// Comillas simples y dobles funcionan de la misma manera.
// Comillas invertidas permiten llamar a variables y expresiones.
let str = "Hola";
let str2 = 'Nubia';
let frase = `se llama ${str2}`;
alert(str);
alert(str2);
alert(frase);

let name = "Nubia";
alert(`Hola, ${name}!`); // Hola, Nubia!
alert(`el resultado es ${1 + 2}`);

// Tipo de dato: Boolean
let nameFieldChecked = true; // o false
let ageFieldChecked = false; // o true

let isGreater = 4 > 1;
alert(isGreater); // true

// Tipo de dato: null
let age = null;
alert(age); // null

// Tipo de dato: undefined
let age2;
alert(age2); // undefined

// Tipo de dato: Object y Symbol
let user = {
    name: "Nubia",
    age: 21,
    trabajo: "Chambeadora"
};
alert(user.name); // Nubia
alert(user.age); // 21
alert(user.trabajo); // Chambeadora

// TypeOf
typeof undefined // "undefined"
typeof 0 // "number"
typeof 10n // "bigint"
typeof true // "boolean"
typeof "foo" // "string"
typeof Symbol("id") // "symbol"
typeof Math // "object"  (1)
typeof null // "object"  (2)
typeof alert // "function"  (3)
