/*
Conversión a String
La conversión a string ocurre cuando necesitamos la representación textual de un valor.
Por ejemplo, alert(value) lo hace para mostrar value como texto.
También podemos llamar a la función String(value) para convertir value a string:
*/

let value = true;
alert(typeof value);

value=(String(value));
alert(typeof value);

/*Conversión numérica
La conversión numérica ocurre automáticamente en funciones matemáticas y expresiones.
Por ejemplo, cuando se aplica la división / a valores no numéricos:*/
alert("6"/"2"); //3 los strings son convertidos a números

/*
La conversión numérica también puede ser explícita, usando la función Number(value) y el operador unario +. Por ejemplo:*/
let str = "123";
alert(typeof str); // string
let num = Number(str); // se convierte en 123
alert(typeof num); // number
/*
Si el string no es un número válido, el resultado de la conversión será NaN. Por ejemplo:*/
let age = Number("un texto arbitrario en vez de un número");
alert(age); // NaN, conversión fallida

/*
Conversión booleana
Los valores que son intuitivamente “vacíos”, como 0, "", null, undefined, y NaN, se convierten en false.
Otros valores se convierten en true.
*/
alert( Boolean(1) ); // true
alert( Boolean(0) ); // false

alert( Boolean("hola") ); // true
alert( Boolean("") ); // false
//el string con un cero "0" es true

alert( Boolean("0") ); // true
alert( Boolean(" ") ); // sólo espacios, también true (cualquier string no vacío es true)
