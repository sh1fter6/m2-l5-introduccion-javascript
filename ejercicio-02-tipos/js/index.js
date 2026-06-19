let nombre = "Toribio Tulio Uribe";
let edad = 67;
let aprendiendoJs = true;
let dudas = null;
let RazonDeIngreso = undefined;
let FechaDeNaimiento = { Dia: 12, Mes: 7, Año: 1997 } //al parecer no es posible usar 07 como numero, debe ser 7.
//espero podder ver en la consola con los valores de cada varible y su tipo 
console.log(nombre, typeof nombre);
console.log(edad, typeof edad);
console.log(aprendiendoJs, typeof aprendiendoJs);
console.log(dudas, typeof dudas);
console.log(RazonDeIngreso, typeof RazonDeIngreso);
console.log(FechaDeNaimiento, typeof FechaDeNaimiento);

/* Con esto puedo ver lo siguiente en terminal:
Martin Miranda Poquet string
26 'number'
true 'boolean'
null 'object'
undefined 'undefined'

al lado derecho hay "index.sj:(con un numero que indica la linea" como por ejemplo index.js.9 para 26 'number'
*/
//ahora intentaré mostrar en consola el object por separad

console.log(FechaDeNaimiento.Dia)
console.log(FechaDeNaimiento.Mes)
console.log(FechaDeNaimiento.Año)

//aprendi que si uso el nombre de la variable original.subvariable me muestra correctamente el resutlado.

//ahora mas bonito

console.log("Dia: ", FechaDeNaimiento.Dia)
console.log("Mes: ", FechaDeNaimiento.Mes)
console.log("Año: ", FechaDeNaimiento.Año) //Entonces si quiero meterle algun valor al resultado puedo hacerlon las mismas reglas de usar "" para texto en bruto (s)