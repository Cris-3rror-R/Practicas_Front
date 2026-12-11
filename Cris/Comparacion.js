// Comparadores
// Ejemplo. Es posible asignarle una variable a una comparación, y luego mostrarla en un alert.
let resultado = 5 > 3; // true
alert(resultado); // Muestra "true"

// Comparación de cadenas, no es necesario llamar algo parecido a equals
alert( 'Z' > 'A' ); // true
alert( 'Glow' > 'Glee' ); // true
alert( 'Bee' > 'Be' ); // true

// Igualdad y diferencia estrictas
// La igualdad estricta (===) compara tanto el valor como el tipo de datos.
// La diferencia estricta (!==) también compara tanto el valor como el tipo de datos.
alert( 0 === false );
alert( "1" !== 1 );