# Patitas Motor

Registro clínico de una veterinaria. Guarda el historial de atenciones de cada mascota usando una lista enlazada y genera un reporte con el historial, el número de atenciones, el costo total y la última vacunación de cada mascota.

## Cómo ejecutarlo

```
# Reporte de todas las mascotas
node src/Reporte.js

# Pruebas de la lista enlazada
node prueba/listas.js

# Pruebas de la pila y el Editor
node prueba/editor.js

# Simulación de la mañana
node prueba/simulacion.js
```

## Simulación

[prueba/simulacion.js](prueba/simulacion.js) atiende los turnos del día con una cola de urgencias y una general (las urgencias pasan primero) y:

- Registra cada atención terminada en el historial de la mascota mediante `Editor`.
- Simula un error de la recepcionista: registra la atención de Simón en Max, lo detecta, lo corrige con `deshacer` y la registra en la mascota correcta.
- Muestra un mensaje si se llama al siguiente con la sala vacía, sin fallar.
- Al final imprime el reporte de atención (orden, llegada, inicio, fin y espera), las esperas promedio y el historial actualizado de las mascotas.

Ejemplo de salida del reporte:

## Estructuras

| Estructura | Archivo | Descripción |
|---|---|---|
| `Nodo` | [src/Nodo.js](src/Nodo.js) | Guarda un `dato` y una referencia `siguiente` al nodo que sigue. |
| `ListaEnlazada` | [src/ListaEnlanzada.js](src/ListaEnlanzada.js) | Lista enlazada simple con `cabeza`, `cola` y `tamanio`. Métodos: `agregarAlFinal`, `agregarAlInicio`, `recorrer`, `aArreglo`, `estaVacia`, `obtenerTamanio`, `buscar`, `insertarDespuesDe`, `eliminar`. |
| `RegistroClinico` | [src/RegistroClinico.js](src/RegistroClinico.js) | Un `Map` donde la clave es el nombre de la mascota y el valor es su `ListaEnlazada` de atenciones. `registrarAtencion(mascota, atencion)` crea el historial si no existe y agrega la atención al final. |
| `Cola` | [src/Cola.js](src/Cola.js) | Cola FIFO enlazada. Métodos: `encolar`, `desencolar`, `verFrente`, `tamanio`. |
| `Pila` | [src/Pila.js](src/Pila.js) | Pila LIFO enlazada. Métodos: `apilar`, `desapilar`, `verTope`, `estaVacia`, `tamanio`. |
| `Editor` | [src/Editor.js](src/Editor.js) | Extiende `RegistroClinico` con `agregar`, `eliminar`, `deshacer` y `rehacer` usando dos pilas. |

La tabla con principio y complejidad de cada estructura está en [bitacora.md](bitacora.md).

## Estructura del proyecto

```
src/
  Nodo.js             
  ListaEnlanzada.js   
  nodos.js            
  RegistroClinico.js  
  Cola.js
  Pila.js
  Editor.js
  recepcion.js
  datos.js            
  Reporte.js          
prueba/
  listas.js           
  colas.js
  editor.js
  simulacion.js
bitacora.md           
```
