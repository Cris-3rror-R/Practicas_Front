/*
Resto %
El operador resto %, a pesar de su apariencia, no está relacionado con porcentajes.
El resultado de a % b es el resto de la división entera de a por b.
*/
alert( 5 % 2 ); // 1, es el resto de 5 dividido por 2
alert( 8 % 3 ); // 2, es el resto de 8 dividido por 3
alert( 8 % 4 ); // 0, es el resto de 8 dividido por 4

/*Exponenciación **
El operador exponenciación a ** b eleva a a la potencia de b.
En matemáticas de la escuela, lo escribimos como ab.
Por ejemplo:*/
alert( 2 ** 2 ); // 2² = 4
alert( 4 ** (1/2) ); // 2 (potencia de 1/2 es lo mismo que raíz cuadrada)
alert( 8 ** (1/3) ); // 2 (potencia de 1/3 es lo mismo que raíz cúbica)

/*
Concatenación de cadenas con el binario +
*/
let s = "my" + "string";
alert(s); // mystring
alert( '1' + 2 ); // "12"
alert( 2 + '1' ); // "21"
alert(2 + 2 + '1' ); // "41" y no "221"
alert('1' + 2 + 2); // "122", no es "14"

/*
Conversión numérica, unario +
La suma + existe en dos formas: la forma binaria que utilizamos arriba y la forma unaria.
El unario suma o, en otras palabras, el operador suma + aplicado a un solo valor, no hace nada a los números. Pero si el operando no es un número, el unario suma lo convierte en un número.
Realmente hace lo mismo que Number(...), pero es más corto.
Por ejemplo:
*/
// Sin efecto en números
let x = 1;
alert( +x ); // 1

let y = -2;
alert( +y ); // -2

// Convierte los no números
alert( +true ); // 1
alert( +"" );   // 0

let apples = "2";
let oranges = "3";
alert( apples + oranges ); // "23", el binario suma concatena las cadenas
// ambos valores convertidos a números antes del operador binario suma
alert( +apples + +oranges ); // 5

// la variante más larga
// alert( Number(apples) + Number(oranges) ); // 5

/*
Incremento DECREMENTO

Incremento ++ incrementa una variable por 1:
Decremento -- decrementa una variable por 1:
*/
let counter = 2;
counter++;      // funciona igual que counter = counter + 1, pero es más corto
alert( counter ); // 3

counter--;      // funciona igual que counter = counter - 1, pero es más corto
alert( counter ); // 1