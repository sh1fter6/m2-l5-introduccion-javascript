console.log("Hola, esto es un log")
console.warn("Esto es una advertencia")
console.info("Esto puede ser informacion") 
console.error("Revisaste la identación?")

console.log(`Este mensaje tiene ${1} boolenano ${true}`) //aqui tambien funciona lo de lo ` y los $ incluso sin variables declaradas.

console.log(
    `%cEl maravilloso mundo de JavaScript`, //coloco el %c al principio aplicandolo todo el texto
    `color: blue; font-size: 30px; background: yellow; border-radius: 10px; border: 3px solid red; font-family: Times New Roman;`)

console.log(
    `%cHola mamá. Soy %chacker`,  //aqui uso dos, defino entonces dos style abajo siguiendo el orden mismo del texto
    `color: green; font-family: monospace; background-color: black; border: green 2px solid; padding: 20px; margin: 5px;font-size: 15px`,
    `color: yellow; font - family: gothic; font - weight: 900`)
//es chistoso por que la verdad no puedo entender por ahora como podria dejar todo en el mismo cajon con diferente estilo pero se puede usar en otros casos como

console.log(
    `%cLa funcion %c&c %cpuede definir %cc%co%cl%co%cr%ce%cs %cdistintos y %cfuentes %cdistintas %cen %ccada %cpalabra`, //cada %c es un limite para el otro. Se aplica de lleno hasta que otro empieza. Es cool porque podemos hacer que desde el js  un mensaje sea rojo o con cierto fondo o con cierta fuente.
    `color: white`,
    `color: blue`,
    `color: white`,
    `color: green`,
    `color: yellow`,
    `color: purple`,
    `color: orange`,
    `color: brown`,
    `color: pink`,
    `color: red`,
    `color: white`,
    `font-family: Courier new; font-style: italic; font-weight: bold;`,
    `font-family: Arial; font-style: normal;`,
    `font-family: Georgia; font-weight: 700;`,
    `font-family: Verdana; font-style: normal; font-weight: 100;`,
    `font-family: Segoe UI; font-style: italic; font-weight: 500;`,
)

//y ahi defino los colores y fuentes para el ejemplo usando tantas funciones como %c para ir completando.
