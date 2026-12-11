//Practica de Ifs and Else If

// Tarea 2. El nombre de JavaScript
let nombre = prompt("¿Cual es el nombre oficial de JavaScript?", "");
if(nombre == "ECMAScript"){
    alert("¡Correcto!");
}else{
    alert("¡No es correcto, es ECMAScript!");
}

// Tarea 3. Mostrar el valor comparado con cero
let numero = prompt("Ingresa un numero", 0);
if(numero == 0){
    alert(0);
}else if(numero < 0){
    alert(-1);
}else{
    alert(1);
}

// Tarea 4. Reescribir if usando operador ternario
let result = (a + b < 4) ? 'Debajo' : 'Encima';


// Tarea 5. Reescribir if...else usando múltiples operadores ternarios
let lgogin = prompt("¿Que puesto tienes", "");
let message = (login == 'Empleado') ? alert('Hola') :
              (login == 'Director') ? alert('Felicidades') :
              (login == '') ? alert('Sin sesión') : '';
