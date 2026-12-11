/*
/*
Booleano
*/
alert( 2 > 1 ); // true (correcto)
alert( 2 == 1 ); // false (incorrecto)
alert( 2 != 1 ); // true (correcto)

//El resultado de una comparación puede asignarse a una variable, igual que cualquier valor:
let result = 5>4;// asignar el resultado de la comparación
alert(result); // true

/*
Comparacion de Cadenas
*/
alert( 'Z' > 'A' ); // true
alert( 'Glow' > 'Glee' ); // true
alert( 'Bee' > 'Be' ); // true

/*
Comparacion de Diferentes Tipos
*/
alert('2' > 1);//true la cadena 2 se convierte en num
alert('01'==1);//true la cadena '01' se convierte en el número 1

//Para valores booleanos, true se convierte en 1 y false en 0.
alert( true == 1 ); // true
alert( false == 0 ); // true
//consecuencia graciosa: 
alert( true + 1 ); // 2 (true se convierte en 1)
let a = 0;
alert( Boolean(a) ); // false

let b = "0";
alert( Boolean(b) ); // true

alert( a == b ); // true!

/**
 * Igualdad Estricta
 * Una comparación regular de igualdad == tiene un problema. No puede diferenciar 0 de `falso’:
 * Lo mismo sucede con una cadena vacía:
 
Esto sucede porque los operandos de diferentes tipos son convertidos a números por el operador de igualdad ==. Una cadena vacía, al igual que false, se convierte en un cero.
¿Qué hacer si queremos diferenciar 0 de false?
Un operador de igualdad estricto === comprueba la igualdad sin conversión de tipo.
En otras palabras, si a y b son de diferentes tipos, entonces a === b retorna inmediatamente false sin intentar convertirlos.
 */
alert( 0 == false ); // true
alert( '' == false ); // true
alert( 0 === false ); // false porque los tipos son diferentes

/* Comparacion con nulos e indefinidos

Para un control de igualdad estricto ===
Estos valores son diferentes, porque cada uno de ellos es de un tipo diferente.

alert( null === undefined ); // false
Para una comparación no estricta ==
Hay una regla especial. Estos dos son una " pareja dulce ": son iguales entre sí (en el sentido de ==), pero no a ningún otro valor.

alert( null == undefined ); // true
*/

//Tarea
alert(5>4); //true
alert("apple">"pineaple");//false
alert("2">"12");//false
alert(undefined ==null);//true
alert(undefined === null);//false
alert(null == "\n0\n");//false
alert(null === +"\n0\n");//false
