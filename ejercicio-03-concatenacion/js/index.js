let nombre = "Toribio";
let apellido = "Uribe";
let ciudad = "Tirua";
let edad = 44;
let ocupacion = "Ingeniero Aeroespacial";

//primero con concatenacion sumando espacios vacios
console.log("Hola, mi nombre es:" + " " + nombre + " " + apellido + "." + " " + "vivo en:" + " " + ciudad + " " + ",tengo:" + " " + edad + " " + "años y soy" + " " + ocupacion)

//ahora con los backtick para que sea mas limpio y sencillo.
console.log(`Hola, me llamo ${nombre} ${apellido},tengo ${edad}. Soy un ${ocupacion} oriundo de ${ciudad}`);
//los $ cita las variables directamente reemplazando, esto hace una linea mas corta. Prefiero esto.

//puedo arrmar una variable que contenga las anteriores. Con eso generar una presentacion ya armada y solo tener que citar la presentacion con la variable presentacion. Esto podria concatenar mas cosas, por ejemplo si quisiera unir esta presentacion a algo mas extenso solo tendria que añadir $(presentacion)
let presentacion = `Hola, me llamo ${nombre} ${apellido},tengo ${edad}. Soy un ${ocupacion} oriundo de ${ciudad}`;
console.log(presentacion);

console.log(`Presentación: ${presentacion}`)
