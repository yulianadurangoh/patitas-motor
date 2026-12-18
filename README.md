# Patitas Motor

Registro clínico de una veterinaria. Guarda el historial de atenciones de cada mascota usando una lista enlazada y genera un reporte con el historial, el número de atenciones, el costo total y la última vacunación de cada mascota.

## Cómo ejecutarlo

```
# Reporte de todas las mascotas
node src/Reporte.js

# Pruebas de la lista enlazada
node prueba/listas.js
```

Ejemplo de salida del reporte:

## Estructuras

| Estructura | Archivo | Descripción |
|---|---|---|
| `Nodo` | [src/Nodo.js](src/Nodo.js) | Guarda un `dato` y una referencia `siguiente` al nodo que sigue. |
| `ListaEnlazada` | [src/ListaEnlanzada.js](src/ListaEnlanzada.js) | Lista enlazada simple con `cabeza`, `cola` y `tamanio`. Métodos: `agregarAlFinal`, `agregarAlInicio`, `recorrer`, `aArreglo`, `estaVacia`, `obtenerTamanio`, `buscar`, `insertarDespuesDe`, `eliminar`. |
| `RegistroClinico` | [src/RegistroClinico.js](src/RegistroClinico.js) | Un `Map` donde la clave es el nombre de la mascota y el valor es su `ListaEnlazada` de atenciones. `registrarAtencion(mascota, atencion)` crea el historial si no existe y agrega la atención al final. |

## Estructura del proyecto

```
src/
  Nodo.js             
  ListaEnlanzada.js   
  nodos.js            
  RegistroClinico.js  
  datos.js            
  Reporte.js          
prueba/
  listas.js           
bitacora.md           
```
