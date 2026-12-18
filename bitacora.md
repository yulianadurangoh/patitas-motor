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

Encolar es algo más lento en la lista porque crea un objeto `Nodo` por turno; el arreglo solo escribe en memoria contigua. Es un costo constante, no cambia la complejidad.
