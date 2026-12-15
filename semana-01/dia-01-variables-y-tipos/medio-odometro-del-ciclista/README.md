# Reto medio - Odómetro del ciclista

## Problema

El objetivo de este reto es transformar los datos crudos de un recorrido en bicicleta en un informe más completo y legible para el usuario. El programa muestra la distancia recorrida en kilómetros y millas, la duración en horas y minutos y la velocidad promedio.

## Entradas

- `km`: kilómetros recorridos, número mayor o igual a 0.
- `minutos`: duración total del recorrido, número entero mayor a 0.
- `millasPorKm`: constante de conversión con el valor de 0.621371 millas por kilómetro.

## Salida

El programa muestra un resumen del recorrido en la consola. Por ejemplo:

```text
Recorrido: 42.5 km (26.41 mi) | Duracion: 2 h 5 min | Velocidad: 20.4 km/h.
```

## Restricciones

- Utilizar `const` y `let`, sin usar `var`.
- No utilizar condicionales ni ciclos.
- No validar los datos de entrada, ya que se asume que son correctos.
- Redondear las millas a dos decimales y la velocidad a un decimal con `Math.round()`.
- Mostrar el resumen con un único template literal, sin concatenar con `+`.
- Utilizar nombres descriptivos en camelCase.

## Fórmulas

```text
millas = redondear(km * millasPorKm * 100) / 100
horas = truncar(minutos / 60)
minutosRestantes = minutos MOD 60
minutosHoras = minutos / 60
velocidadPromedio = redondear((km / minutosHoras) * 10) / 10
```

## Solución paso a paso

### 1. Declaración de constantes

Utilicé `const` porque los valores se mantienen durante la ejecución del programa y no necesitan ser reasignados. También seguí la convención de utilizar `const` cuando un valor no necesita cambiar.

### 2. Conversión de kilómetros a millas

Multipliqué `km` por `millasPorKm` para obtener la distancia en millas. Después multipliqué el resultado por 100 para desplazar el punto decimal dos posiciones, utilicé `Math.round()` para redondear al entero más cercano y dividí entre 100 para obtener el resultado con un máximo de dos decimales.

```js
const millas = Math.round((km * millasPorKm) * 100) / 100
```

### 3. Cálculo de horas y minutos restantes

Dividí los minutos entre 60 porque una hora tiene 60 minutos. Utilicé `Math.floor()` para redondear hacia abajo y obtener las horas completas. Con el operador módulo `%` obtuve los minutos restantes de la división.

```js
const horas = Math.floor(minutos / 60)
const minutosRestantes = minutos % 60
```

### 4. Cálculo de la velocidad promedio

Convertí los minutos totales a horas sin eliminar los decimales, porque necesito tener en cuenta toda la duración del recorrido. Después dividí los kilómetros entre ese tiempo para obtener la velocidad en km/h.

Utilicé `Math.round()` multiplicando y dividiendo por 10 porque en este cálculo solo necesito redondear a un decimal.

```js
const minutosHoras = minutos / 60
const velocidadPromedio = Math.round((km / minutosHoras) * 10) / 10
```

### 5. Mostrar el resumen

Utilicé un template literal para mostrar todos los resultados en un solo mensaje. Con `${}` pude insertar las constantes directamente dentro del texto sin utilizar concatenación.

## Traza del primer ejemplo

Datos de entrada: `km = 42.5` y `minutos = 125`.

| Variable | Operación | Resultado |
|---|---|---|
| `millas` | Math.round(42.5 * 0.621371 * 100) / 100 | 26.41 |
| `horas` | Math.floor(125 / 60) | 2 |
| `minutosRestantes` | 125 % 60 | 5 |
| `minutosHoras` | 125 / 60 | 2.08333... |
| `velocidadPromedio` | Math.round((42.5 / (125 / 60)) * 10) / 10 | 20.4 |

## Tabla de pruebas

Realicé las pruebas cambiando únicamente los valores de `km` y `minutos` y ejecutando `node index.js` en la terminal.

| Prueba | km | Minutos | Resultado esperado (millas, duración y velocidad) | Resultado obtenido (millas, duración y velocidad) |
|---|---:|---:|---|---|
| Ejemplo 1 | 42.5 | 125 | 26.41 mi, 2 h 5 min, 20.4 km/h | 26.41 mi, 2 h 5 min, 20.4 km/h |
| Ejemplo 2 | 10 | 60 | 6.21 mi, 1 h 0 min, 10 km/h | 6.21 mi, 1 h 0 min, 10 km/h |
| Caso borde | 0 | 45 | 0 mi, 0 h 45 min, 0 km/h | 0 mi, 0 h 45 min, 0 km/h |
| Caso propio 1 | 25 | 90 | 15.53 mi, 1 h 30 min, 16.7 km/h | 15.53 mi, 1 h 30 min, 16.7 km/h |
| Caso propio 2 | 15 | 30 | 9.32 mi, 0 h 30 min, 30 km/h | 9.32 mi, 0 h 30 min, 30 km/h |

Los resultados numéricos coincidieron en las cinco pruebas. En la salida utilicé `Duracion` sin tilde, a diferencia del formato del enunciado. En la primera prueba todavía se imprimía un resultado individual que eliminé antes de realizar la segunda prueba.

## Complejidad Big O

### Complejidad temporal: O(1)

El programa siempre realiza la misma cantidad de operaciones sin importar los kilómetros recorridos o la duración. No utiliza ciclos ni realiza cálculos repetidos según el valor de las entradas.

### Complejidad espacial: O(1)

El programa utiliza una cantidad fija de constantes para guardar los datos y los resultados. No necesita almacenar más datos a medida que aumentan los kilómetros o los minutos.

## Cómo ejecutar

Desde la carpeta del reto, ejecutar:

```bash
node index.js
```