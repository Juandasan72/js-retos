const monto = 187_000
const billete100 = 100_000
const billete50 = 50_000
const billete20  = 20_000
const billete10 = 10_000
const billete5 = 5_000
const billete2 = 2_000
const moneda1 = 1_000

let restante = monto

const cantidad100 = Math.floor(restante / billete100)
restante %= billete100

const cantidad50 = Math.floor( restante / billete50)
restante %= billete50

const cantidad20 = Math.floor( restante / billete20)
restante %= billete20

const cantidad10 = Math.floor( restante / billete10)
restante %= billete10

const cantidad5 = Math.floor( restante / billete5)
restante %= billete5

const cantidad2 = Math.floor( restante / billete2)
restante %= billete2

const cantidad1 = Math.floor( restante / moneda1)
restante %= moneda1

let totalDePiezas = 0

totalDePiezas += cantidad100
totalDePiezas += cantidad50
totalDePiezas += cantidad20
totalDePiezas += cantidad10
totalDePiezas += cantidad5
totalDePiezas += cantidad2
totalDePiezas += cantidad1

console.log(`100.000 x${cantidad100}`)
console.log(`50.000 x${cantidad50}`)
console.log(`20.000 x${cantidad20}`)
console.log(`10.000 x${cantidad10}`)
console.log(`5.000 x${cantidad5}`)
console.log(`2.000 x${cantidad2}`)
console.log(`1.000 x${cantidad1}`)
console.log(`Total piezas: ${totalDePiezas}`)