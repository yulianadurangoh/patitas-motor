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
