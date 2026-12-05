//Modal Alert
alert("Hello");

//Modal Prompt
//result = prompt(title, [default]);
//La funcion Prompt acepta dos argumentos, el primero es el texto que se mostrara en la ventana 
//y el segundo es un valor por defecto que se mostrara en el campo de texto de la ventana.
let age = prompt ('¿Cuántos años tienes?', 100);
alert(`Tienes ${age} años!`); //Tienes 100 años!

//Modal Confirm
//result = confirm(question);
//La funcion Confirm acepta un argumento, el cual es el texto que se mostrara en la ventana.
let isBoss = confirm("¿Eres el jefe?");
alert(isBoss); // true si se pulsa "Aceptar", false si se pulsa "Cancelar"
