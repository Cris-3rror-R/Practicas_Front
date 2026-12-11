// Practica de Operadores Logicos
// Tarea 1. Mostrar si la edad esta entre 14 y 90 años
let edad = prompt("¿Cual es tu edad?", 0);
if (edad >= 14 && edad <= 90) alert("Puedes pasar");

// Tarea 2. Mostrar si la edad NO esta entre 14 y 90 años
if (!(edad >= 14 && edad <= 90)) alert("No puedes pasar");

// Tarea 3. Iniciar sesion
let usuario = prompt("¿Cual es tu usuario?", "");
let contra
if (usuario == "Admin"){
    if (contra = prompt("¿Cual es tu contraseña?", "") == "TheMaster"){
        alert("Bienvenido");
    }else if (contra == null){
        alert("Cancelado");
    }else{
        alert("Contraseña incorrecta");
    }
}else if (usuario == null){
alert("Cancelado");
}else{
    alert("No te conozco");
}

