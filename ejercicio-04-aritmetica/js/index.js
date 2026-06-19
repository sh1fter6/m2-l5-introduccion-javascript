let x = 100;
let y = 70;

console.log(`Suma: ${x + y}`)
console.log(`Resta: ${x - y}`)
console.log(`Multiplicación: ${x * y}`)
console.log(`División: ${x / y}`)
console.log(`Resto de dividir uno entre otro ${x % y}`) // se llama Modulo y investigando, es super  útil para un montón de contextos, como definir si un numero es par o generar un ciclo de pintado.

let resultado = x + y

//cambié el 50 (y) por 70
console.log(resultado)


let temperaturaC = 0

function celsiusAFahrenheit(temperaturaC) {
    return (temperaturaC * 9 / 5) + 32;
}

console.log(celsiusAFahrenheit(temperaturaC))