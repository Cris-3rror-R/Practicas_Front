alert("Hello");

/*prompt
result = prompt(title, [default]);
El usuario puede escribir algo en el campo de entrada de solicitud y presionar OK, así obtenemos ese texto en result. O puede cancelar la entrada, con el botón “Cancelar” o presionando la tecla Esc, de este modo se obtiene null en result.
La llamada a prompt retorna el texto del campo de entrada o null si la entrada fue cancelada.
*/

let age = prompt ('¿Cuántos años tienes?', 100);
alert(`Tienes ${age} años!`); //Tienes 100 años!

/*confirm
result = confirm(pregunta);
La función confirm muestra una ventana modal con una pregunta y dos botones: OK y CANCELAR.
El resultado es true si se pulsa OK y false en caso contrario.
Por ejemplo:
*/
let isBoss = confirm("¿Eres el jefe?");
alert( isBoss ); // true si se pulsa OK

/*
alert
muestra un mensaje.
prompt
muestra un mensaje pidiendo al usuario que introduzca un texto. Retorna el texto o, si se hace clic en CANCELAR o se presiona Esc, retorna null.
confirm
muestra un mensaje y espera a que el usuario pulse “OK” o “CANCELAR”. Retorna true si se presiona OK y false si se presiona CANCEL/Esc.
*/

let name = prompt("Name?: ");
alert(`OMG eres ${name}`);


