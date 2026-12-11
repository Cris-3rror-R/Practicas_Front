let year = prompt('¿En qué año fue publicada la especificación ECMAScript-2015?', '');

if (year < 2015) {
  alert( 'Muy poco...' );
} else if (year > 2015) {
  alert( 'Muy Tarde' );
} else {
  alert( '¡Exactamente!' );
}

/*operador ternario
El operador está representado por el signo de cierre de interrogación ?. A veces es llamado “ternario” porque el operador tiene tres operandos, es el único operador de JavaScript que tiene esa cantidad.
La Sintaxis es:
let result = condition ? value1 : value2;

Se evalúa condition: si resulta verdadera entonces devuelve value1 , de lo contrario value2.
*/
// el operador de comparación  "age > 18" se ejecuta primero de cualquier forma
// (no necesitamos agregar los paréntesis)
let accessAllowed = age > 18 ? true : false;
/* // es lo mismo que
let accessAllowed = age > 18;*/

//Multiples ?
let age = prompt('¿edad?', 18);

let message = (age < 3) ? '¡Hola, bebé!' :
  (age < 18) ? '¡Hola!' :
  (age < 100) ? '¡Felicidades!' :
  '¡Qué edad tan inusual!';

alert( message );

//Uso no tradicional de ?
let company = prompt('¿Qué compañía creó JavaScript?', '');

(company == 'Netscape') ?
   alert('¡Correcto!') : alert('Equivocado.');


//Tarea
if ("0") {
  alert( 'Hello' );
} //se mostrara el alert? si

let name = prompt("Cual es el nombre 'oficial' de JS?", '');
if (name == "ECMAScript"){
    alert("SI!")
}else{
    alert("ES ECMAScript")
}

let num = prompt('Escribe un num', '');
let mensaje = (num >0)? '1': 
    (num <0)? '-1' :
    '0';
alert(mensaje);

//rescribir if - ?
let result = (a + b < 4) ? 'Debajo': 'Encima';

let mesagge = (login == 'Empleado') ? 'Hola':
    (login == 'Director') ? 'Felicidades' :
    (login == '') ? 'Sin login' : '';


