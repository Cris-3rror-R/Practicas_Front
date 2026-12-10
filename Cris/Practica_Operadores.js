// Practica. Operadores aritmeticos
// Tarea 1
let a = 1, b = 1;
let c = ++a;
let d = b++;
// Valores de a, b, c y d después de las operaciones
alert(a); // 2
alert(b); // 2
alert(c); // 2
alert(d); // 1

// Tarea 2
a=2;
let x = 1 + (a *= 2);
alert(x); // 5
alert(a); // 4

// Tarea 3
"" + 1 + 0 // 1
"" - 1 + 0 //-1
true + false // 1
6 / "3" // 2
"2" * "3" // 6
4 + 5 + "px" // "9px"
"$" + 4 + 5 // $45
"4" - 2 // 42
"4px" - 2   // NaN
"  -9  " + 5 // "  -4"
"  -9  " - 5 // -14
null + 1    // 1
undefined + 1   // NaN
" \t \n" - 2    // -2

// Tarea 4
a = prompt("Primer número?", 1);
b = prompt("Segundo número?", 2);
alert(+a + +b);