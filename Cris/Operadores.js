// Operadores básicos de JavaScript

let x = 10;
let y = 5;

//Operadores unario
x = -x;
alert (x); // -10

//Operadores binario
let suma = x + y; // -5
alert (suma);

// Operadores aritméticos básicos
let Suma = x + y; 
let Resta = x - y; 
let Multi = x * y; 
let Divi = x / y; 

// Operador resto(modulo) %
alert (x % y); // -10 % 5 = 0
alert (x % 3); // -10 % 3 = -1
alert (x % 4); // -10 % 4 = -2

// Operador exponencial **
alert (x ** 2); // -10 ** 2 = 100
alert (x ** 3); // -10 ** 3 = -1000
alert (x ** 0.5); // -10 ** 0.5 = NaN

// Concatenación de cadenas con el binario
let nombre = "Cris" + " y " +" Nubia ";
let saludo = nombre + "son amix";
alert (saludo);

alert ("1" + 2); // "12"
alert (2 + "1"); // "21"

alert (2 + 2 + "1"); // "41"
alert ("1" + 2 + 2); // "122"

alert ( 2 - "1"); // 1
alert ( "6" / "2"); // 3

// Conversión númerica, Unario +
// Sin efecto en números
x = 1;
alert (+x); // 1
x = -2;
alert (+x); // -2
// Convierte los no números
alert (+true); // 1
alert (+"");

// Operadores binarios y cadenas
let apples = "2";
let oranges = "3";
alert( apples + oranges ); // "23" (concatenación de cadenas)

// Incremento
let Cont = 2
Cont++; 
alert (Cont); // 3
++Cont;
alert (Cont); // 4

//Decremento
Cont = 2
Cont--;
alert (Cont); // 1
--Cont;
alert (Cont); // 0

//Operadores a nivel de bits
/*
    AND ( & )
    OR ( | )
    XOR ( ^ )
    NOT ( ~ )
    LEFT SHIFT ( << )
    RIGHT SHIFT ( >> )
    ZERO-FILL RIGHT SHIFT ( >>> )
*/

//Operador ,. Sirve para evaluar varias expresiones y devuelve el valor de la última expresión.
let a = (1 + 2, 3 + 4);
alert(a); // 7 (el valor de la última expresión)