# Reto   Cajero sin ciclos

## Problema

El objetivo de este reto es crear un programa que reciba un monto de dinero y calcule la cantidad de billetes y monedas que debe entregar un cajero, utilizando la menor cantidad de piezas posible.

## Entrada

- `monto`: número entero mayor o igual a 0 y múltiplo de 1.000.
- Denominaciones disponibles: 100.000, 50.000, 20.000, 10.000, 5.000 y 2.000 pesos, y una moneda de 1.000 pesos.

## Salida

El programa muestra la cantidad de piezas por cada denominación y el total de piezas entregadas. Por ejemplo, para un monto de 187.000 pesos:

```text
100.000 x1
50.000 x1
20.000 x1
10.000 x1
5.000 x1
2.000 x1
1.000 x0
Total piezas: 6
```

## Restricciones

- No utilizar ciclos, arreglos ni condicionales.
- Declarar una constante por cada denominación.
- Utilizar `Math.floor()` para calcular las cantidades.
- Actualizar el restante con `%=` y acumular las piezas con `+=`.
- Mostrar todas las denominaciones, incluso cuando su cantidad sea 0.

## Solución paso a paso

### 1. Declaración de las variables

Utilicé `const` para declarar el monto y las denominaciones porque sus valores no necesitan ser reasignados durante la ejecución. También utilicé el separador numérico `_` para que los números grandes fueran más legibles.

Declaré `restante` con `let` porque su valor cambia cada vez que calculo una denominación. Lo inicialicé con el valor de `monto` para conservar el monto original.

```js
let restante = monto
```

### 2. Cantidad de billetes y dinero restante

Dividí el dinero restante entre el valor del billete y utilicé `Math.floor()` para redondear hacia abajo, ya que solo puedo entregar billetes completos.

Después utilicé `%=` para obtener el residuo de la división y guardarlo nuevamente en `restante`. Primero calculo la cantidad y luego actualizo el restante, porque necesito el valor anterior para realizar la división.

```js
const cantidad100 = Math.floor(restante / billete100)
restante %= billete100
```

Repetí este procedimiento para las siete denominaciones, empezando por la de mayor valor y terminando con la moneda de 1.000.

### 3. Total de piezas

Inicialicé `totalDePiezas` en 0 y utilicé `+=` para ir acumulando las cantidades de cada denominación. Utilicé `let` porque el total cambia con cada suma.

```js
let totalDePiezas = 0

totalDePiezas += cantidad100
totalDePiezas += cantidad50
totalDePiezas += cantidad20
totalDePiezas += cantidad10
totalDePiezas += cantidad5
totalDePiezas += cantidad2
totalDePiezas += cantidad1
```

El total representa la cantidad de billetes y monedas, no el valor del dinero entregado.

### 4. Mostrar los resultados

Utilicé template literals para mostrar la cantidad de cada denominación y el total de piezas en la consola, incluyendo las cantidades que tienen un valor de 0.

## Estrategia voraz

La estrategia voraz consiste en elegir la mejor opción disponible en cada paso. En este caso, empecé por el billete de mayor denominación y calculé cuántos podía entregar antes de pasar al siguiente.

Con las denominaciones del reto, que siguen el patrón de valores 1, 2 y 5 por cada escala de diez, se pueden agrupar piezas de menor valor para reemplazarlas por menos piezas de mayor valor. Por ejemplo, cinco billetes de 2.000 equivalen a uno de 10.000, y dos billetes de 50.000 equivalen a uno de 100.000. Elegir las denominaciones de mayor a menor permite obtener el mínimo de piezas para este conjunto, suponiendo que hay suficientes billetes y monedas disponibles. La moneda de 1.000 permite completar cualquier monto válido que quede pendiente.

Esta estrategia no garantiza el mínimo de piezas para cualquier conjunto de denominaciones.

## Traza del ejemplo de 187.000

| Denominación | Restante inicial | Cantidad | Restante final | Total acumulado |
|---:|---:|---:|---:|---:|
| 100.000 | 187.000 | 1 | 87.000 | 1 |
| 50.000 | 87.000 | 1 | 37.000 | 2 |
| 20.000 | 37.000 | 1 | 17.000 | 3 |
| 10.000 | 17.000 | 1 | 7.000 | 4 |
| 5.000 | 7.000 | 1 | 2.000 | 5 |
| 2.000 | 2.000 | 1 | 0 | 6 |
| 1.000 | 0 | 0 | 0 | 6 |

El total acumulado de la tabla muestra cómo se suman las cantidades; en mi código realizo esta suma después de calcular todas las denominaciones.

## Tabla de pruebas

Realicé seis pruebas cambiando únicamente la constante `monto` y ejecutando `node index.js` en la terminal.

Las cantidades de cada resultado están organizadas de mayor a menor denominación: 100.000, 50.000, 20.000, 10.000, 5.000, 2.000 y 1.000.

| Prueba | Monto | Cantidades esperadas | Cantidades obtenidas | Total esperado | Total obtenido |
|---|---:|---|---|---:|---:|
| Ejemplo 1 | 187.000 | 1, 1, 1, 1, 1, 1, 0 | 1, 1, 1, 1, 1, 1, 0 | 6 | 6 |
| Ejemplo 2 | 9.000 | 0, 0, 0, 0, 1, 2, 0 | 0, 0, 0, 0, 1, 2, 0 | 3 | 3 |
| Caso borde 1 | 0 | 0, 0, 0, 0, 0, 0, 0 | 0, 0, 0, 0, 0, 0, 0 | 0 | 0 |
| Caso borde 2 | 1.000 | 0, 0, 0, 0, 0, 0, 1 | 0, 0, 0, 0, 0, 0, 1 | 1 | 1 |
| Caso propio 1 | 286.000 | 2, 1, 1, 1, 1, 0, 1 | 2, 1, 1, 1, 1, 0, 1 | 7 | 7 |
| Caso propio 2 | 40.000 | 0, 0, 2, 0, 0, 0, 0 | 0, 0, 2, 0, 0, 0, 0 | 2 | 2 |

Los seis casos dieron las cantidades y los totales esperados. En la primera prueba todavía tenía mensajes individuales de comprobación, que eliminé antes de realizar la segunda prueba.

## Complejidad Big O

### Complejidad temporal: O(1)

El programa siempre realiza la misma cantidad de operaciones porque trabaja con siete denominaciones fijas. Sin importar el monto ingresado, no necesita ejecutar más divisiones, residuos o sumas.

### Complejidad espacial: O(1)

El programa utiliza una cantidad fija de variables y constantes para guardar el monto, las denominaciones, las cantidades, el restante y el total de piezas. No utiliza arreglos ni necesita más espacio de almacenamiento cuando aumenta el monto.

## Cómo ejecutar

Desde la carpeta del reto dificil-cajero-sin-ciclos, ejecutar:

```bash
node index.js
```
