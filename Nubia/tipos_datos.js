/*
 JS  es “dinámicamente tipados”, lo que significa que allí hay tipos de datos, 
 pero las variables no están vinculadas rígidamente a ninguno de ellos.
*/
let message = "Holi"
message = 124
alert(message)//muestra 124

/*Number
El  tipo number representa tanto enteros como flotantes
*/
let n =  123
n = 12.34
alert(n)
//Además de los números comunes, existen los llamados “valores numéricos especiales” que también pertenecen a este tipo de datos: Infinity, -Infinity y NaN.
alert(1/0);//infinity
alert(Infinity);//infinity
alert( "no es un número" / 2 ); // NaN, tal división es errónea

//BigInt
console.log(9007199254740991 + 1); // 9007199254740992
console.log(9007199254740991 + 2); // 9007199254740992
/*“number” no puede representar de forma segura valores enteros mayores que (253-1) (eso es 9007199254740991), o menor que -(253-1) para negativos.
BigInt es un tipo de datos especial creado para almacenar enteros muy grandes.
la "n" al final significa que es un BigInt*/
const bigInt = 1234567890123456789012345678901234567890n;

//String
/*
En JavaScript, hay 3 tipos de comillas.

Comillas dobles: "Hola".
Comillas simples: 'Hola'.
Backticks (comillas invertidas): `Hola`.
Las comillas dobles y simples son comillas “sencillas” (es decir, funcionan igual). No hay diferencia entre ellas en JavaScript.

Los backticks son comillas de “funcionalidad extendida”. Nos permiten incrustar variables y expresiones en una cadena de caracteres encerrándolas en ${...}
*/
let str = "Hola";
let str2 = 'Las comillas simples también están bien';
let phrase = `se puede incrustar otro ${str}`;

//Boolean (tipo logico)
let nameFieldChecked = true;
let ageFieldChecked = false;
//tambien pueden ser el resultado de comparaciones
let isGreater = 4>1;
alert(isGreater);//muestra true

//El valor nulo
let age = null;
/*
En JavaScript, null no es una “referencia a un objeto inexistente” o un “puntero nulo” como en otros lenguajes.
Es sólo un valor especial que representa “nada”, “vacío” o “valor desconocido”.
El código anterior indica que el valor de age es desconocido o está vacío por alguna razón.
*/

//El valor undefined
/*
El valor especial undefined también se distingue. Hace un tipo propio, igual que null.
El significado de undefined es “valor no asignado”.
Si una variable es declarada, pero no asignada, entonces su valor es undefined:
*/
let age1;
alert(age1)//mostrara "undefined"
//Técnicamente, es posible asignar undefined a cualquier variable:
let age2 = 10;
age2 = undefined
alert(age2)//'undefined'

//Object and symbol
/*
El tipo object (objeto) es especial.
Todos los demás tipos se llaman “primitivos” porque sus valores pueden contener una sola cosa (ya sea una cadena, un número, o lo que sea). Por el contrario, los objetos se utilizan para almacenar colecciones de datos y entidades más complejas.
El tipo symbol (símbolo) se utiliza para crear identificadores únicos para los objetos.
*/

//Operador typeof
/*El operador typeof devuelve el tipo de dato del operando. 
Es útil cuando queremos procesar valores de diferentes tipos de forma diferente o simplemente queremos hacer una comprobación rápida.
La llamada a typeof x devuelve una cadena con el nombre del tipo:
*/

typeof undefined;
typeof 0; //number
typeof 10n; //bigint
typeof 'hola';//string
typeof true;//boolean
typeof Symbol(id);//symbol
typeof Math // "object"  (1)
typeof null // "object"  (2)
typeof alert // "function"  (3)