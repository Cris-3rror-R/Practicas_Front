//Sufijo y prefijo
/*
let a =1, b=1;

let c = ++a; // a se incrementa, luego se asigna
alert(c); // 2
let d = b++ //no lo afecta
alert(d); //1

//Resultado de asignacion
let a2 = 2;
let x = 1+(a *=2)//5
alert(x)

//Conversion de Tipos
alert("" + 1 + 0) //10
alert("" - 1 + 0) //-1
alert(true + false) //1
alert(6 / "3")//2
alert("2" * "3") //6
alert(4 + 5 + "px") //9px
alert("$" + 4 + 5)//$45
alert("4" - 2)//2
alert("4px" - 2) //Nan
alert("  -9  " + 5) //-9 5
alert("  -9  " - 5)//-14
alert(null + 1) //1
alert(undefined + 1) //Nan
alert(" \t \n" - 2)//-2

*/
//Arreglar
let a = prompt("¿Primer número?", 1);
let b = prompt("¿Segundo número?", 2);

alert(+a + +b); // Debe dar 3
