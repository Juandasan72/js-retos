const km  = 42.5
const minutos = 125
const millasPorKm = 0.621371

const millas = Math.round(( km * millasPorKm ) * 100) /100

const horas = Math.floor(minutos / 60)
const minutosRestantes = minutos % 60

const minutosHoras = minutos / 60
const velocidadPromedio = Math.round((km / minutosHoras) * 10) / 10

console.log( `Recorrido: ${km} km (${millas} mi) | Duracion: ${horas} h ${minutosRestantes} min | Velocidad: ${velocidadPromedio} km/h.`)