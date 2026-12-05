// Conversion de tipos de datos

// Conversion a String
let value = true;
alert(typeof value); // boolean

value = String(value); // ahora value es el string "true"
alert(typeof value); // string

// Conversion a Numerica
let str = "123";
alert(typeof str); // string

let num = Number(str); // se convierte en 123
alert(typeof num); // number

// Marcara un error debido que es posible convertir dicho texto a un number regresara un NaN
let age = Number("un texto arbitrario en vez de un número");
alert(age);

// Ejemplos de dicha conversion a number
alert( Number("   123   ") ); // 123
alert( Number("123z") );      // NaN (error al leer el número cuando encuentra "z")
alert( Number(true) );        // 1
alert( Number(false) );       // 0

// Conversion a Boolean
// Los valores vacios son FALSE mientras que los valores no vacios son TRUE
alert( Boolean(1) ); // true
alert( Boolean(0) ); // false
alert( Boolean("hola") ); // true
alert( Boolean("") ); // false
