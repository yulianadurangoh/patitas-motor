# Bitácora

## Lista enlazada de registros clínicos de Lola

### Diagrama (lista intacta)

Cada nodo guarda un `dato` (el registro) y un `siguiente` (la flecha al nodo que sigue).

```
cabeza
  ↓
[02/02] -> [15/03] -> [20/05] -> null
  n1        n2        n3
```

El recorrido (`while (actual) { ...; actual = actual.siguiente; }`) visita n1 → n2 → n3 y se detiene al llegar a `null`.

### Experimento: perder un enlace a propósito

Se ejecutó `n1.siguiente = null;`.

```
cabeza
  ↓
[02/02] -> null      [15/03] -> [20/05] -> null
  n1                  n2        n3
                     (inalcanzables)
```


**Por qué ocurre:**

- Una lista enlazada no tiene índices: la única forma de llegar a un nodo es seguir las flechas desde la cabeza.
- Al poner `n1.siguiente = null`, el recorrido avanza a `actual = null` y el `while` termina, creyendo que la lista acabó.
- n2 y n3 siguen existiendo y siguen enlazados entre sí, pero ninguna flecha desde la cabeza llega a ellos. En este script las constantes `n2` y `n3` aún los referencian; en un programa real, si nadie más los referencia, el recolector de basura los elimina y los registros se pierden sin ningún error.

## Complejidad de cada operación

n es la cantidad de nodos de la lista.

| Operación | Complejidad | Por qué |
|---|---|---|
| agregarAlFinal | O(1) | Se usa la cola, no hay que recorrer |
| agregarAlInicio | O(1) | Solo se cambia la cabeza |
| recorrer | O(n) | Visita todos los nodos |
| aArreglo | O(n) | Visita todos los nodos |
| estaVacia | O(1) | Solo mira el tamaño |
| obtenerTamanio | O(1) | Devuelve el contador |
| buscar | O(n) | En el peor caso revisa todos los nodos |
| insertarDespuesDe | O(n) | Buscar el nodo cuesta O(n), insertar es O(1) |
| eliminar | O(n) | Hay que buscar el nodo y su anterior |
| eliminar la cola | O(n) | Hay que llegar al penúltimo nodo |

## Por qué eliminar la cola requiere recorrer la lista

- Cada nodo solo conoce al siguiente, no al anterior.Para quitar la cola el penúltimo nodo debe apuntar a null y la cola debe pasar a ser ese nodo, la cola no sabe quién es su anterior, así que la única forma de encontrarlo es empezar en la cabeza y avanzar hasta el penúltimo.

## Cola de turnos: Cola enlazada vs arreglo (push/shift)

### Medición

| Implementación | Encolar 100.000 | Desencolar 100.000 |
|---|---|---|
| Cola enlazada | 5,88 ms | 1,05 ms |
| Arreglo (push / shift) | 1,99 ms | 630,52 ms |

### Complejidad

| Operación | Cola enlazada | Arreglo |
|---|---|---|
| encolar | O(1) | push: O(1) amortizado |
| desencolar | O(1) | shift: O(n) |
| ver frente | O(1) | O(1) (arr[0]) |
| tamaño | O(1) | O(1) |

### Por qué difieren

Encolar es algo más lento en la lista porque crea un objeto Nodo por turno; el arreglo solo escribe en memoria contigua. Es un costo constante, no cambia la complejidad.

## Pila y Editor (deshacer / rehacer)

### Pila: nodos o arreglo

Se implementó con **nodos enlazados** (tope apunta al último elemento apilado; cada nodo apunta al anterior).

- apilar y desapilar solo cambian la referencia tope: **O(1) en el peor caso**, sin copiar nada.
- Con un arreglo (push/pop) también sería O(1), pero solo *amortizado*: cuando el arreglo se llena hay que redimensionarlo y copiarlo (O(n) esa vez).
- Además reutiliza Nodo, igual que Cola y ListaEnlazada, y no se reserva memoria por adelantado.
- verTope, estaVacia y tamanio son O(1) (se lee tope o el contador).

### Editor

Editor extiende RegistroClinico y usa dos pilas: pilaDeshacer y pilaRehacer. Cada acción es un objeto { tipo, mascota, atencion, indice, revertir, repetir }:

| Acción | revertir | repetir |
|---|---|---|
| agregar | eliminarEn(indice) | registrarAtencion(...) |
| eliminar | insertarEn(indice, atencion) | eliminarEn(indice) |

- Se guarda el indice para que deshacer una eliminación devuelva la atención a su posición original.
- deshacer() desapila de pilaDeshacer, ejecuta revertir y apila en pilaRehacer; rehacer() hace lo inverso.
- Regla: agregar y eliminar (acciones nuevas) vacían pilaRehacer.
- Complejidad: deshacer/rehacer cuestan O(n) por la lista simple (hay que recorrer hasta indice); las operaciones de pila son O(1).

### Secuencia de prueba del Editor

| Paso | Historial | Pila deshacer | Pila rehacer |
|---|---|---|---|
| 1. agregar A | A | agregar A | vacía |
| 2. agregar B | A, B | agregar B, agregar A | vacía |
| 3. eliminar A | B | eliminar A, agregar B, agregar A | vacía |
| 4. deshacer | A, B | agregar B, agregar A | eliminar A |
| 5. deshacer | A | agregar A | agregar B, eliminar A |
| 6. rehacer | A, B | agregar B, agregar A | eliminar A |
| 7. agregar C | A, B, C | agregar C, agregar B, agregar A | vacía |
| 8. rehacer | A, B, C | agregar C, agregar B, agregar A | vacía |


## Resumen de estructuras del motor

n es la cantidad de elementos de la estructura.

| Estructura | Principio | Uso en Patitas | Complejidad de operaciones principales |
|---|---|---|---|
| ListaEnlazada | Secuencial | Historial de atenciones de cada mascota | agregarAlFinal O(1), agregarAlInicio O(1), buscar O(n), eliminar O(n), recorrer O(n) |
| Cola (urgencias y general) | FIFO | Turnos de espera en recepción | encolar O(1), desencolar O(1), verFrente O(1) |
| Pila (deshacer y rehacer) | LIFO | Acciones del Editor para revertir y repetir | apilar O(1), desapilar O(1), verTope O(1) |
| RegistroClinico | Secuencial (Map de listas) | Historiales indexados por mascota | registrarAtencion O(1), obtenerHistorial O(1) |
| Catalogo | Jerárquica (árbol con hijos en ListaEnlazada) | Servicios, rutas y precio de paquete | buscar O(h), precio O(h), consultar O(h) |
| Editor | LIFO (dos pilas sobre RegistroClinico) | Agregar y eliminar atenciones con deshacer y rehacer | agregar O(1), eliminar O(n), deshacer O(n), rehacer O(n) |

## Simulación de la mañana

- Cada atención terminada se registra en el historial de la mascota con Editor.agregar.
- Error simulado: la atención de Simón se registra en Max, se detecta al comparar la mascota de la atención con el historial, se corrige con deshacer y se registra de nuevo en Simón.
- Validación: si se llama al siguiente con la sala vacía, se muestra un mensaje y se devuelve null sin lanzar error.
- Al final se imprime el reporte (orden, llegada, inicio, fin y espera) y el historial de cada mascota.

## Traza de contarServicios sobre Cirugías

Catálogo recursivo: cada categoría tiene servicios y subcategorías. contarServicios suma los servicios propios más el conteo de cada subcategoría.

```
1. contarServicios(Cirugías)
   total = 0 (servicios vacío)
   2. contarServicios(Esterilización)
      total = 2 (Gata, Perra)
      sin subcategorías → retorna 2
   total = 0 + 2 = 2
   3. contarServicios(Limpieza dental)
      total = 1 (Con anestesia)
      sin subcategorías → retorna 1
   total = 2 + 1 = 3
   retorna 3
```

- Caso base: categoría sin subcategorías, el for no itera y retorna solo sus servicios.
- Pila de llamadas en el punto más profundo: contarServicios(Esterilización) sobre contarServicios(Cirugías), 2 llamadas.
- Luego se desapila Esterilización, se apila Limpieza dental y se desapila; Cirugías retorna 3.
- Resultado: 3 servicios.

## Errores comunes en precioPaquete

el error comun es aplicar el 0.9 dentro de cada llamada recursiva.

| Llamada | Cálculo | Resultado |
|---|---|---|
| Esterilización | (280000 + 350000) * 0.9 | 567000 |
| Limpieza dental | 150000 * 0.9 | 135000 |
| Cirugías | (0 + 567000 + 135000) * 0.9 | 631800 |

- Correcto: 780000 * 0.9 = 702000.
- Con el error: 631800, es decir 18,9 % de descuento en lugar de 10 %.
- cada servicio se descuenta una vez por cada nivel que atraviesa (0.9 elevado a la profundidad), por lo que el descuento crece con la profundidad del árbol.
## Recursión sobre la lista enlazada

Cada método recursivo usa un auxiliar que recibe un nodo.

### imprimirAlReves

```js
_imprimirDesde(nodo) {
  if (!nodo) return;
  this._imprimirDesde(nodo.siguiente);
  console.log(nodo.dato);
}
```

- La lista solo tiene enlaces hacia adelante, no se puede caminar hacia atrás.
- La llamada al siguiente va antes de imprimir, así que cada nodo queda pendiente en la pila de llamadas.
- Al llegar a null las llamadas retornan en orden inverso: la última en entrar (la atención más reciente) se imprime primero.
- Es comportamiento LIFO. Lo hace la pila de llamadas, sin arreglo ni Pila explícita.

### Verificación

Con Lola (3 atenciones), Toby (3) y Mía (2), cada método recursivo da el mismo resultado que su versión iterativa.

| Mascota | Tamaño | Costo total | Buscar | Buscar sin resultado | Al revés |
|---|---|---|---|---|---|
| Lola | igual | 275000 | igual | null en ambas | igual |
| Toby | igual | 265000 | igual | null en ambas | igual |
| Mía | igual | 280000 | igual | null en ambas | igual |

### 100.000 atenciones

- Iterativa: cuenta los 100.000 nodos sin problema.
- Recursiva: RangeError, Maximum call stack size exceeded.
- Profundidad máxima de pila medida en Node 22: unas 7.800 llamadas. Con 5.000 nodos funciona, con 10.000 falla.
- Cada nodo deja un marco pendiente hasta que vuelve la llamada más profunda. n nodos son n marcos a la vez, memoria O(n).
- La pila es mucho más pequeña que el heap: la lista cabe en memoria, la pila no.
- JavaScript no optimiza llamadas de cola, un acumulador no lo evita.

### Complejidad

n es la cantidad de nodos.

| Operación | Iterativa tiempo | Iterativa memoria | Recursiva tiempo | Recursiva memoria |
|---|---|---|---|---|
| Tamaño | O(1) con contador, O(n) recorriendo | O(1) | O(n) | O(n) |
| Costo total | O(n) | O(1) | O(n) | O(n) |
| Buscar | O(n) | O(1) | O(n) | O(n) |
| Imprimir al revés | O(n) | O(n), requiere arreglo o pila | O(n) | O(n), pila de llamadas |

### Versión oficial

| Operación | Oficial | Razón |
|---|---|---|
| Tamaño | obtenerTamanio | O(1), sin depender de la pila |
| Costo total | Iterativa | Mismo tiempo, O(1) de memoria, no se desborda |
| Buscar | Iterativa | La recursiva no gana nada y falla desde unos 10.000 nodos |
| Imprimir al revés | Recursiva | Evita arreglo y pila explícita. Un historial por mascota es corto |

Si un historial pasara de unos miles de atenciones, imprimirAlReves debe pasar a iterativa con arreglo.
