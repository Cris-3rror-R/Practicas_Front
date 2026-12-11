// Condicionales If, Else y Else If

// Operador ternario
// Forma generica = let result = condition ? value1 : value2;
// Caso sin usar ternario
let accessAllowed;
let age = prompt('¿Qué edad tienes?', '');
if (age > 18) {
  accessAllowed = true;
} else {
  accessAllowed = false;
}
alert(accessAllowed);

// Caso usando operador ternario
accessAllowed = (age > 18) ? true : false;
alert(accessAllowed);


// Caso de multiples condiciones usando operador ternario
age = prompt('¿edad?', 18);
let message = (age < 3) ? '¡Hola, bebé!' :
  (age < 18) ? '¡Hola!' :
  (age < 100) ? '¡Felicidades!' :
  '¡Qué edad tan inusual!';
alert( message );